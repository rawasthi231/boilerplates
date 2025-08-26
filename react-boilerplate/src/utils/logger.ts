import type { LogLevel, LogEntry } from '@/types';
import { FEATURE_FLAGS } from '@/constants';

/**
 * Logger class for consistent logging throughout the application
 */
class Logger {
  private isDebugMode: boolean;

  constructor() {
    this.isDebugMode = FEATURE_FLAGS.ENABLE_DEBUG_MODE;
  }

  /**
   * Create a log entry
   */
  private createLogEntry(
    level: LogLevel,
    message: string,
    context?: Record<string, unknown>,
    error?: Error
  ): LogEntry {
    return {
      level,
      message,
      timestamp: new Date().toISOString(),
      context,
      error,
    };
  }

  /**
   * Format log entry for console output
   */
  private formatLogEntry(entry: LogEntry): string {
    const timestamp = new Date(entry.timestamp).toLocaleTimeString();
    const level = entry.level.toUpperCase().padEnd(5);
    const context = entry.context ? ` | ${JSON.stringify(entry.context)}` : '';
    const error = entry.error ? ` | Error: ${entry.error.message}` : '';
    
    return `[${timestamp}] ${level} | ${entry.message}${context}${error}`;
  }

  /**
   * Log debug message
   */
  debug(message: string, context?: Record<string, unknown>): void {
    if (this.isDebugMode) {
      const entry = this.createLogEntry('debug', message, context);
      console.debug(this.formatLogEntry(entry));
    }
  }

  /**
   * Log info message
   */
  info(message: string, context?: Record<string, unknown>): void {
    const entry = this.createLogEntry('info', message, context);
    console.info(this.formatLogEntry(entry));
  }

  /**
   * Log warning message
   */
  warn(message: string, context?: Record<string, unknown>, error?: Error): void {
    const entry = this.createLogEntry('warn', message, context, error);
    console.warn(this.formatLogEntry(entry));
  }

  /**
   * Log error message
   */
  error(message: string, context?: Record<string, unknown>, error?: Error): void {
    const entry = this.createLogEntry('error', message, context, error);
    console.error(this.formatLogEntry(entry));
    
    // In production, you might want to send this to an error tracking service
    if (!this.isDebugMode && FEATURE_FLAGS.ENABLE_ANALYTICS) {
      this.sendToErrorTracking(entry);
    }
  }

  /**
   * Send error to tracking service (placeholder for production implementation)
   */
  private sendToErrorTracking(entry: LogEntry): void {
    // This would typically send to Sentry, LogRocket, or similar service
    // For now, we'll just log to console in production
    console.error('Error tracking:', entry);
  }

  /**
   * Log API request
   */
  logApiRequest(method: string, url: string, data?: unknown): void {
    this.debug(`API Request: ${method} ${url}`, { data });
  }

  /**
   * Log API response
   */
  logApiResponse(method: string, url: string, status: number, data?: unknown): void {
    const level = status >= 400 ? 'warn' : 'debug';
    const message = `API Response: ${method} ${url} - ${status}`;
    
    if (level === 'warn') {
      this.warn(message, { data });
    } else {
      this.debug(message, { data });
    }
  }

  /**
   * Log API error
   */
  logApiError(method: string, url: string, error: Error, data?: unknown): void {
    this.error(`API Error: ${method} ${url}`, { data }, error);
  }

  /**
   * Log user action
   */
  logUserAction(action: string, context?: Record<string, unknown>): void {
    this.info(`User Action: ${action}`, context);
  }

  /**
   * Log performance metric
   */
  logPerformance(operation: string, duration: number, context?: Record<string, unknown>): void {
    this.debug(`Performance: ${operation} took ${duration}ms`, context);
  }
}

// Export singleton instance
export const logger = new Logger();

// Export individual methods for convenience
export const { debug, info, warn, error, logApiRequest, logApiResponse, logApiError, logUserAction, logPerformance } = logger; 