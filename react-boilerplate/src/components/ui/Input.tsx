import React from 'react';

import { cn } from '@/utils';
import type { InputProps } from '@/types';

export const Input: React.FC<InputProps> = ({
  name,
  label,
  type = 'text',
  placeholder,
  required = false,
  disabled = false,
  error,
  value,
  onChange,
  className,
  ...props
}) => {
  const inputId = `input-${name}`;
  const errorId = `error-${name}`;

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    if (onChange) {
      onChange(event.target.value);
    }
  };

  const inputClasses = cn(
    'input',
    error && 'border-red-500 focus:ring-red-500',
    className
  );

  const InputElement = type === 'textarea' ? 'textarea' : 'input';

  return (
    <div className="space-y-2">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <InputElement
        id={inputId}
        name={name}
        type={type === 'textarea' ? undefined : type}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        value={value}
        onChange={handleChange}
        className={inputClasses}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? errorId : undefined}
        {...props}
      />
      {error && (
        <p id={errorId} className="text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}; 