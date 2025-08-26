import * as yup from 'yup';
import { VALIDATION_RULES } from '@/constants';

/**
 * Common validation schemas for forms
 */
export const validationSchemas = {
  email: yup
    .string()
    .required('Email is required')
    .matches(VALIDATION_RULES.EMAIL.PATTERN, VALIDATION_RULES.EMAIL.MESSAGE),

  password: yup
    .string()
    .required('Password is required')
    .min(VALIDATION_RULES.PASSWORD.MIN_LENGTH, VALIDATION_RULES.PASSWORD.MESSAGE)
    .matches(VALIDATION_RULES.PASSWORD.PATTERN, VALIDATION_RULES.PASSWORD.MESSAGE),

  confirmPassword: (passwordField: string = 'password') =>
    yup
      .string()
      .required('Please confirm your password')
      .oneOf([yup.ref(passwordField)], 'Passwords must match'),

  name: yup
    .string()
    .required('Name is required')
    .min(VALIDATION_RULES.NAME.MIN_LENGTH, `Name must be at least ${VALIDATION_RULES.NAME.MIN_LENGTH} characters`)
    .max(VALIDATION_RULES.NAME.MAX_LENGTH, `Name must be no more than ${VALIDATION_RULES.NAME.MAX_LENGTH} characters`)
    .matches(VALIDATION_RULES.NAME.PATTERN, 'Name must contain only letters and spaces'),

  phone: yup
    .string()
    .required('Phone number is required')
    .matches(/^[\+]?[1-9][\d]{0,15}$/, 'Please enter a valid phone number'),

  url: yup
    .string()
    .url('Please enter a valid URL'),

  required: (fieldName: string) =>
    yup.string().required(`${fieldName} is required`),

  minLength: (fieldName: string, min: number) =>
    yup.string().min(min, `${fieldName} must be at least ${min} characters`),

  maxLength: (fieldName: string, max: number) =>
    yup.string().max(max, `${fieldName} must be no more than ${max} characters`),

  number: yup
    .number()
    .typeError('Must be a number')
    .required('Number is required'),

  positiveNumber: yup
    .number()
    .typeError('Must be a number')
    .positive('Must be a positive number')
    .required('Number is required'),

  integer: yup
    .number()
    .typeError('Must be a number')
    .integer('Must be an integer')
    .required('Number is required'),
};

/**
 * Common form schemas
 */
export const formSchemas = {
  login: yup.object({
    email: validationSchemas.email,
    password: validationSchemas.password,
  }),

  register: yup.object({
    firstName: validationSchemas.name,
    lastName: validationSchemas.name,
    email: validationSchemas.email,
    password: validationSchemas.password,
    confirmPassword: validationSchemas.confirmPassword(),
  }),

  profile: yup.object({
    firstName: validationSchemas.name,
    lastName: validationSchemas.name,
    email: validationSchemas.email,
    phone: validationSchemas.phone.optional(),
    bio: yup.string().max(500, 'Bio must be no more than 500 characters').optional(),
  }),

  contact: yup.object({
    name: validationSchemas.name,
    email: validationSchemas.email,
    subject: validationSchemas.required('Subject'),
    message: validationSchemas.required('Message').min(10, 'Message must be at least 10 characters'),
  }),
};

/**
 * Custom validation functions
 */
export const validators = {
  /**
   * Validate email format
   */
  isValidEmail: (email: string): boolean => {
    return VALIDATION_RULES.EMAIL.PATTERN.test(email);
  },

  /**
   * Validate password strength
   */
  isStrongPassword: (password: string): boolean => {
    return VALIDATION_RULES.PASSWORD.PATTERN.test(password);
  },

  /**
   * Validate phone number format
   */
  isValidPhone: (phone: string): boolean => {
    return /^[\+]?[1-9][\d]{0,15}$/.test(phone);
  },

  /**
   * Validate URL format
   */
  isValidUrl: (url: string): boolean => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  },

  /**
   * Check if value is empty
   */
  isEmpty: (value: unknown): boolean => {
    if (value === null || value === undefined) return true;
    if (typeof value === 'string') return value.trim().length === 0;
    if (Array.isArray(value)) return value.length === 0;
    if (typeof value === 'object') return Object.keys(value).length === 0;
    return false;
  },

  /**
   * Check if value is not empty
   */
  isNotEmpty: (value: unknown): boolean => {
    return !validators.isEmpty(value);
  },
};

/**
 * Get validation error message
 */
export function getValidationError(field: string, rule: string, params?: Record<string, unknown>): string {
  const messages: Record<string, Record<string, string>> = {
    email: {
      required: 'Email is required',
      format: 'Please enter a valid email address',
    },
    password: {
      required: 'Password is required',
      min: `Password must be at least ${VALIDATION_RULES.PASSWORD.MIN_LENGTH} characters`,
      pattern: VALIDATION_RULES.PASSWORD.MESSAGE,
    },
    name: {
      required: 'Name is required',
      min: `Name must be at least ${VALIDATION_RULES.NAME.MIN_LENGTH} characters`,
      max: `Name must be no more than ${VALIDATION_RULES.NAME.MAX_LENGTH} characters`,
      pattern: 'Name must contain only letters and spaces',
    },
  };

  return messages[field]?.[rule] || `${field} is invalid`;
} 