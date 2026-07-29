'use client';

import { HTMLAttributes } from 'react';
import { BaseInput, BaseInputProps, generateBaseInputStyle } from './base-input';
import { cn } from '@/utils';

export type InputType = 'text' | 'email' | 'password';

export interface InputProps
  extends
    BaseInputProps,
    Pick<HTMLAttributes<HTMLInputElement>, 'onChange' | 'onFocus' | 'onBlur'> {
  value?: string;
  type?: InputType;
  maxLength?: number;
  wrapperProps?: Partial<BaseInputProps>;
}

/** Text/email/password field built on BaseInput. */
export const Input = ({
  id,
  label,
  required,
  maxLength,
  className,
  wrapperProps,
  highlight,
  value,
  error,
  readonly,
  ...rest
}: InputProps) => {
  return (
    <BaseInput
      id={id}
      label={label}
      required={required}
      error={error}
      readonly={readonly}
      {...wrapperProps}
    >
      <input
        id={id}
        value={value ?? ''}
        maxLength={maxLength}
        readOnly={readonly}
        className={cn(generateBaseInputStyle(highlight, !!error), className)}
        {...rest}
      />
    </BaseInput>
  );
};
