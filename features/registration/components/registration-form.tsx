'use client';

import { Button, DatePicker, Input, PhoneNumber, Select, TextArea } from '@/components';
import { SubmitEvent, useCallback, useEffect } from 'react';
import {
  ReturnTypeOfUseRegistrationForm,
  UseRegistrationFormErrors,
} from '../hooks/use-registration-form';
import { RegistrationField, RegistrationFormValues, RegistrationValues } from '../type';
import { genderOptions, preferredLanguageOptions, nationalityOptions } from '../options';
import { cn } from '@/utils';

export interface RegistrationFormProps {
  readonly?: boolean;
  form: ReturnTypeOfUseRegistrationForm;
  onValuesChange?: (values: Partial<RegistrationValues>) => void;
  onActiveFieldChange?: (fieldId: string) => void;
  onErrorsChange?: (errors: UseRegistrationFormErrors) => void;
  onSubmit?: (values: RegistrationFormValues) => void;
}

const RegistrationFormID = 'registration-form';
/** Full patient registration form: renders all fields, tracks per-field validation/focus, and reports changes/submission to the parent. */
export const RegistrationForm = ({
  readonly,
  form,
  onValuesChange,
  onActiveFieldChange,
  onErrorsChange,
  onSubmit,
}: RegistrationFormProps) => {
  const { values, errors, validate } = form;

  const handleFieldChange = useCallback(
    (fieldId: RegistrationField, value: string) => {
      if (!onValuesChange) return;
      onErrorsChange?.(validate(fieldId, value));

      const updaterValues: Partial<RegistrationValues> = {
        ...values,
        [fieldId]: value,
      };

      onValuesChange(updaterValues);
    },
    [onValuesChange, onErrorsChange, validate, values]
  );

  const handleSubmit = (e: SubmitEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    const isValid = Object.values(nextErrors).every((error) => !error);
    if (!isValid) return;
    onSubmit?.(values);
  };

  useEffect(() => {
    const node = document.getElementById(RegistrationFormID);
    if (!node || !onActiveFieldChange) return;
    const onFocusin = (e: FocusEvent) => {
      const target = e.target as HTMLElement;
      if (['input', 'select', 'textarea', 'button'].includes(target.tagName.toLowerCase())) {
        onActiveFieldChange(target.id);
      }
    };

    const onFocusout = () => {
      onActiveFieldChange('');
    };
    node.addEventListener('focusin', onFocusin);
    node.addEventListener('focusout', onFocusout);

    return () => {
      node.removeEventListener('focusin', onFocusin);
      node.removeEventListener('focusout', onFocusout);
    };
  }, [onActiveFieldChange]);

  const getFieldProps = useCallback(
    (id: RegistrationField, required?: boolean, maxLength?: number) => {
      const label = (id[0].toUpperCase() + id.slice(1)).replaceAll('_', ' ');

      return {
        id: id as string,
        label,
        placeholder: label,
        required,
        highlight: values?.active_field == id,
        value: values?.[id],
        onChange: (
          e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
        ) => {
          handleFieldChange(id, e.target.value);
        },
        onBlur: () => {
          onErrorsChange?.(validate(id));
        },
        error: errors?.[id],
        readonly,
        ...(maxLength && { maxLength }),
      };
    },
    [errors, handleFieldChange, onErrorsChange, readonly, validate, values]
  );

  return (
    <form
      onSubmit={handleSubmit}
      id={RegistrationFormID}
      className={cn(
        'z-10 w-full px-4 py-8 tablet:px-8 rounded-md flex flex-col space-y-4 bg-white overflow-visible'
      )}
    >
      <div className="grid grid-cols-1 tablet:grid-cols-3 gap-4">
        <Input {...getFieldProps('first_name', true, 64)} />
        <Input {...getFieldProps('middle_name', false, 64)} />
        <Input {...getFieldProps('last_name', true, 64)} />
      </div>
      <div className="grid grid-cols-1 tablet:grid-cols-2 gap-4">
        <DatePicker {...getFieldProps('date_of_birth', true)} />
        <Select {...getFieldProps('gender', true)} data={genderOptions} />
      </div>
      <PhoneNumber {...getFieldProps('phone_number', true)} />
      <Input {...getFieldProps('email', true, 256)} />
      <TextArea {...getFieldProps('address', true, 256)} />
      <Select {...getFieldProps('preferred_language', true)} data={preferredLanguageOptions} />
      <Select {...getFieldProps('nationality', true)} data={nationalityOptions} />
      <p className="text-md text-zinc-900 font-medium">Emergency contact</p>
      <Input {...getFieldProps('emergency_contact_name', false, 128)} />
      <Input {...getFieldProps('emergency_contact_relationship', false, 64)} />
      <Button
        disabled={Object.values(errors).some(Boolean) || readonly}
        readonly={readonly}
        id="submit"
        highlight={values?.active_field == 'submit'}
        className="mt-6"
      >
        Submit
      </Button>
    </form>
  );
};
