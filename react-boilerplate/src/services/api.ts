import type { ApiResponse, ApiError } from '@/types';
import {
  APP_CONFIG,
  API_CONSTANTS,
  HTTP_STATUS,
  ERROR_MESSAGES,
} from '@/constants';
import { logger } from '@/utils/logger';

/**
 * Custom error class for API errors
 */
export class ApiServiceError extends Error {
  public status: number;
  public code: string;
  public details?: Record<string, unknown>;

  constructor(
    message: string,
    status: number,
    code: string,
    details?: Record<string, unknown>
  ) {
    super(message);
    this.name = 'ApiServiceError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

/**
 * API service class for making HTTP requests
 */
class ApiService {
  private baseUrl: string;
  private timeout: number;

  constructor() {
    this.baseUrl = APP_CONFIG.API_BASE_URL;
    this.timeout = APP_CONFIG.API_TIMEOUT;
  }

  /**
   * Get authentication headers
   */
  private getAuthHeaders(): Record<string, string> {
    const token = localStorage.getItem('user-token');
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  /**
   * Get default headers
   */
  private getDefaultHeaders(): Record<string, string> {
    return {
      'Content-Type': 'application/json',
      ...this.getAuthHeaders(),
    };
  }

  /**
   * Create timeout promise
   */
  private createTimeoutPromise(): Promise<never> {
    return new Promise((_, reject) => {
      setTimeout(() => {
        reject(new ApiServiceError(ERROR_MESSAGES.NETWORK_ERROR, 0, 'TIMEOUT'));
      }, this.timeout);
    });
  }

  /**
   * Make HTTP request with retry logic
   */
  private async makeRequest<T>(
    url: string,
    options: RequestInit,
    retryCount = 0
  ): Promise<ApiResponse<T>> {
    const fullUrl = url.startsWith('http') ? url : `${this.baseUrl}${url}`;

    logger.logApiRequest(options.method || 'GET', fullUrl, options.body);

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), this.timeout);

      const response = await Promise.race([
        fetch(fullUrl, {
          ...options,
          signal: controller.signal,
          headers: {
            ...this.getDefaultHeaders(),
            ...options.headers,
          },
        }),
        this.createTimeoutPromise(),
      ]);

      clearTimeout(timeoutId);

      logger.logApiResponse(options.method || 'GET', fullUrl, response.status);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new ApiServiceError(
          errorData.message || ERROR_MESSAGES.UNKNOWN_ERROR,
          response.status,
          errorData.code || 'HTTP_ERROR',
          errorData.details
        );
      }

      const data = await response.json();
      return data as ApiResponse<T>;
    } catch (error) {
      logger.logApiError(options.method || 'GET', fullUrl, error as Error);

      // Retry logic for network errors
      if (
        retryCount < API_CONSTANTS.RETRY_ATTEMPTS &&
        this.shouldRetry(error as Error)
      ) {
        await this.delay(API_CONSTANTS.RETRY_DELAY * (retryCount + 1));
        return this.makeRequest<T>(url, options, retryCount + 1);
      }

      throw error;
    }
  }

  /**
   * Check if request should be retried
   */
  private shouldRetry(error: Error): boolean {
    if (error instanceof ApiServiceError) {
      // Don't retry client errors (4xx) except for 408, 429
      if (error.status >= 400 && error.status < 500) {
        return error.status === 408 || error.status === 429;
      }
      // Retry server errors (5xx)
      return error.status >= 500;
    }
    // Retry network errors
    return error.name === 'TypeError' || error.name === 'AbortError';
  }

  /**
   * Delay function for retry logic
   */
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * GET request
   */
  async get<T>(
    url: string,
    params?: Record<string, string>
  ): Promise<ApiResponse<T>> {
    const queryString = params
      ? `?${new URLSearchParams(params).toString()}`
      : '';
    return this.makeRequest<T>(`${url}${queryString}`, { method: 'GET' });
  }

  /**
   * POST request
   */
  async post<T>(url: string, data?: unknown): Promise<ApiResponse<T>> {
    return this.makeRequest<T>(url, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  /**
   * PUT request
   */
  async put<T>(url: string, data?: unknown): Promise<ApiResponse<T>> {
    return this.makeRequest<T>(url, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  /**
   * PATCH request
   */
  async patch<T>(url: string, data?: unknown): Promise<ApiResponse<T>> {
    return this.makeRequest<T>(url, {
      method: 'PATCH',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  /**
   * DELETE request
   */
  async delete<T>(url: string): Promise<ApiResponse<T>> {
    return this.makeRequest<T>(url, { method: 'DELETE' });
  }

  /**
   * Upload file
   */
  async upload<T>(
    url: string,
    file: File,
    onProgress?: (progress: number) => void
  ): Promise<ApiResponse<T>> {
    const formData = new FormData();
    formData.append('file', file);

    const xhr = new XMLHttpRequest();

    return new Promise((resolve, reject) => {
      xhr.upload.addEventListener('progress', event => {
        if (event.lengthComputable && onProgress) {
          const progress = (event.loaded / event.total) * 100;
          onProgress(progress);
        }
      });

      xhr.addEventListener('load', () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          try {
            const data = JSON.parse(xhr.responseText);
            resolve(data);
          } catch (error) {
            reject(
              new ApiServiceError(
                'Invalid JSON response',
                xhr.status,
                'PARSE_ERROR'
              )
            );
          }
        } else {
          reject(
            new ApiServiceError('Upload failed', xhr.status, 'UPLOAD_ERROR')
          );
        }
      });

      xhr.addEventListener('error', () => {
        reject(
          new ApiServiceError(ERROR_MESSAGES.NETWORK_ERROR, 0, 'NETWORK_ERROR')
        );
      });

      xhr.open('POST', `${this.baseUrl}${url}`);

      // Add auth header if available
      const token = localStorage.getItem('user-token');
      if (token) {
        xhr.setRequestHeader('Authorization', `Bearer ${token}`);
      }

      xhr.send(formData);
    });
  }
}

// Export singleton instance
export const apiService = new ApiService();

// Export individual methods for convenience
export const {
  get,
  post,
  put,
  patch,
  delete: deleteRequest,
  upload,
} = apiService;
