'use client';

import { useCallback, useMemo, useState } from 'react';
import { defaultRegistrationFormValues, RegistrationField, RegistrationFormValues } from '../type';

export type UseRegistrationFormErrors = Partial<Record<RegistrationField, string>>;

export const registrationRequiredFields: (keyof RegistrationFormValues)[] = [
  'first_name',
  'last_name',
  'date_of_birth',
  'gender',
  'phone_number',
  'email',
  'address',
  'nationality',
  'preferred_language',
];

/**
 * Max length per field. Mirrors the server's `REGISTRATION_FIELD_MAX_LENGTH`
 * in `registration-validation.ts` — the server re-checks this independently
 * since it can't trust the client's input `maxLength` alone.
 */
export const registrationFieldMaxLength: Partial<Record<keyof RegistrationFormValues, number>> = {
  first_name: 64,
  middle_name: 64,
  last_name: 64,
  date_of_birth: 256,
  gender: 256,
  phone_number: 10,
  preferred_language: 256,
  nationality: 256,
  address: 256,
  email: 256,
  emergency_contact_name: 128,
  emergency_contact_relationship: 64,
};

export const validateRegistrationField = (key: keyof RegistrationFormValues, value?: string) => {
  const compare = value?.trim();
  if (!compare?.length) {
    return 'This field is required';
  }

  const maxLength = registrationFieldMaxLength[key];
  if (maxLength && compare.length > maxLength) {
    return 'Too long';
  }

  if (
    (key === 'phone_number' && compare.length > 10) ||
    (key === 'phone_number' && compare.length < 10)
  ) {
    return 'Invalid phone number';
  }

  if (key === 'email') {
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!regex.test(compare)) {
      return 'Invalid email';
    }
  }

  return '';
};

/**
 * Manages the registration form's state: current values and
 * validation errors. Also exports the list of required fields
 * and the validation rules, so other hooks (like progress
 * tracking) can reuse them.
 */
export const useRegistrationForm = (defaultValues?: Partial<RegistrationFormValues>) => {
  const [values, setValues] = useState<RegistrationFormValues>({
    ...defaultRegistrationFormValues,
    ...defaultValues,
  });

  const [errors, setErrorsState] = useState<UseRegistrationFormErrors>({});

  const validate = useCallback(
    (key?: keyof RegistrationFormValues, value?: string) => {
      let nextErrors: UseRegistrationFormErrors = {};

      if (key && !registrationRequiredFields.includes(key)) return errors;

      if (key) {
        const error = validateRegistrationField(key, value ?? values[key]);
        nextErrors = errors;
        nextErrors[key] = error;
      } else {
        registrationRequiredFields.forEach((key) => {
          const error = validateRegistrationField(key, value ?? values[key]);
          nextErrors[key] = error;
        });
      }

      const clonedErrors = structuredClone(nextErrors);
      setErrorsState(clonedErrors);
      return clonedErrors;
    },
    [values, errors]
  );

  const setErrors = useCallback((nextErrors: UseRegistrationFormErrors) => {
    setErrorsState(nextErrors);
  }, []);

  const handleSetValues = useCallback(
    (updatedValues: Partial<RegistrationFormValues>) => {
      setValues((prev) => ({
        ...prev,
        ...updatedValues,
      }));
    },
    [setValues]
  );

  return useMemo(() => {
    return {
      values,
      validate,
      setValues: handleSetValues,
      errors,
      setErrors,
    };
  }, [values, validate, handleSetValues, errors, setErrors]);
};

export type ReturnTypeOfUseRegistrationForm = ReturnType<typeof useRegistrationForm>;
