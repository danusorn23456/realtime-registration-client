'use client';

import { HTMLAttributes } from 'react';
import { BaseInput, BaseInputProps, generateBaseInputStyle } from './base-input';
import { cn } from '@/utils';

export type SelectionOption = {
  label: string;
  value: string;
};

export type SelectionOptions = SelectionOption[];

export interface SelectProps
  extends
    BaseInputProps,
    Pick<HTMLAttributes<HTMLSelectElement>, 'onChange' | 'onFocus' | 'onBlur'> {
  data?: SelectionOptions;
  value?: string;
  wrapperProps?: Partial<BaseInputProps>;
}

/** Dropdown field built on BaseInput; renders a placeholder option plus `data` as selectable options. */
export const Select = ({
  id,
  label,
  required,
  value,
  highlight,
  placeholder = ' -- select an option --',
  wrapperProps,
  error,
  readonly,
  ...rest
}: SelectProps) => {
  return (
    <BaseInput
      id={id}
      label={label}
      required={required}
      readonly={readonly}
      error={error}
      {...wrapperProps}
    >
      <select
        id={id}
        value={value}
        className={cn(
          generateBaseInputStyle(highlight, !!error),
          !value?.length && 'text-zinc-400'
        )}
        {...rest}
      >
        <option disabled value={''}>
          {placeholder}
        </option>
        {rest.data?.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </BaseInput>
  );
};
