import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { VALIDATION_RULES } from '@/constants';

const registerSchema = yup.object({
  firstName: yup
    .string()
    .required('First name is required')
    .min(VALIDATION_RULES.NAME.MIN_LENGTH, `First name must be at least ${VALIDATION_RULES.NAME.MIN_LENGTH} characters`)
    .max(VALIDATION_RULES.NAME.MAX_LENGTH, `First name must be no more than ${VALIDATION_RULES.NAME.MAX_LENGTH} characters`)
    .matches(VALIDATION_RULES.NAME.PATTERN, 'First name must contain only letters and spaces'),
  lastName: yup
    .string()
    .required('Last name is required')
    .min(VALIDATION_RULES.NAME.MIN_LENGTH, `Last name must be at least ${VALIDATION_RULES.NAME.MIN_LENGTH} characters`)
    .max(VALIDATION_RULES.NAME.MAX_LENGTH, `Last name must be no more than ${VALIDATION_RULES.NAME.MAX_LENGTH} characters`)
    .matches(VALIDATION_RULES.NAME.PATTERN, 'Last name must contain only letters and spaces'),
  email: yup
    .string()
    .required(VALIDATION_RULES.EMAIL.MESSAGE)
    .matches(VALIDATION_RULES.EMAIL.PATTERN, VALIDATION_RULES.EMAIL.MESSAGE),
  password: yup
    .string()
    .required('Password is required')
    .min(VALIDATION_RULES.PASSWORD.MIN_LENGTH, VALIDATION_RULES.PASSWORD.MESSAGE)
    .matches(VALIDATION_RULES.PASSWORD.PATTERN, VALIDATION_RULES.PASSWORD.MESSAGE),
  confirmPassword: yup
    .string()
    .required('Please confirm your password')
    .oneOf([yup.ref('password')], 'Passwords must match'),
}).required();

interface RegisterFormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export const RegisterPage: React.FC = () => {
  const { t } = useLanguage();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<RegisterFormData>({
    resolver: yupResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData): Promise<void> => {
    try {
      // Simulate API call
      console.log('Register data:', data);
      
      // Simulate loading
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Simulate error (for demo purposes)
      if (data.email === 'error@example.com') {
        setError('root', {
          type: 'manual',
          message: 'An account with this email already exists.',
        });
        return;
      }
      
      // Success - redirect or update state
      console.log('Registration successful');
    } catch (error) {
      setError('root', {
        type: 'manual',
        message: 'An error occurred. Please try again.',
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 dark:text-white">
            {t('auth.register')}
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
            Or{' '}
            <a
              href="/login"
              className="font-medium text-primary-600 hover:text-primary-500"
            >
              {t('auth.login')}
            </a>
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input
                {...register('firstName')}
                name="firstName"
                label={t('forms.firstName')}
                type="text"
                placeholder="Enter your first name"
                required
                error={errors.firstName?.message}
              />
              
              <Input
                {...register('lastName')}
                name="lastName"
                label={t('forms.lastName')}
                type="text"
                placeholder="Enter your last name"
                required
                error={errors.lastName?.message}
              />
            </div>
            
            <Input
              {...register('email')}
              name="email"
              label={t('forms.email')}
              type="email"
              placeholder="Enter your email"
              required
              error={errors.email?.message}
            />
            
            <Input
              {...register('password')}
              name="password"
              label={t('forms.password')}
              type="password"
              placeholder="Enter your password"
              required
              error={errors.password?.message}
            />
            
            <Input
              {...register('confirmPassword')}
              name="confirmPassword"
              label={t('forms.confirmPassword')}
              type="password"
              placeholder="Confirm your password"
              required
              error={errors.confirmPassword?.message}
            />
          </div>

          {errors.root && (
            <div className="text-red-600 dark:text-red-400 text-sm text-center">
              {errors.root.message}
            </div>
          )}

          <div>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={isSubmitting}
              className="w-full"
            >
              {t('auth.register')}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}; 