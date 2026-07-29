'use client';

import { useMemo } from 'react';
import { RegistrationFormValues } from '../type';
import { registrationRequiredFields, validateRegistrationField } from './use-registration-form';

/**
 * Counts how many required fields currently pass validation,
 * and turns that into a percentage. Used to show a progress
 * bar for the registration form.
 */
export const useRegistrationProgress = (data: RegistrationFormValues) => {
  const totalRequiredFields = registrationRequiredFields.length;

  const completedFields = useMemo(() => {
    let completed = 0;
    registrationRequiredFields.forEach((key) => {
      if (data[key]) {
        if (!validateRegistrationField(key, data[key])) {
          completed++;
        }
      }
    });
    return completed;
  }, [data]);

  const progressPercentage = ((completedFields / totalRequiredFields) * 100).toFixed(0);

  return {
    total_required_fields: totalRequiredFields,
    completed_field: completedFields,
    progress_percentage: progressPercentage,
  };
};
