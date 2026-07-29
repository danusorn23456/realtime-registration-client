'use client';

import { HTMLAttributes } from 'react';
import { BaseInput, BaseInputProps, generateBaseInputStyle } from './base-input';
import { cn } from '@/utils';

export interface DatePickerProps
  extends
    BaseInputProps,
    Pick<HTMLAttributes<HTMLInputElement>, 'onChange' | 'onFocus' | 'onBlur'> {
  value?: string;
  wrapperProps?: Partial<BaseInputProps>;
}

/** Date field built on BaseInput; wraps a native `<input type="date">`. */
export const DatePicker = ({
  id,
  label,
  required,
  wrapperProps,
  highlight,
  value,
  error,
  readonly,
  ...rest
}: DatePickerProps) => {
  return (
    <BaseInput
      id={id}
      label={label}
      required={required}
      readonly={readonly}
      error={error}
      {...wrapperProps}
    >
      <input
        id={id}
        value={value ?? ''}
        readOnly={readonly}
        type="date"
        className={cn(
          generateBaseInputStyle(highlight, !!error),
          !value?.length && 'text-zinc-400'
        )}
        {...rest}
      />
    </BaseInput>
  );
};
