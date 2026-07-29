'use client';

import { HTMLAttributes } from 'react';
import { BaseInput, BaseInputProps, generateBaseInputStyle } from './base-input';
import { cn } from '@/utils';

export interface TextAreaProps
  extends
    BaseInputProps,
    Pick<HTMLAttributes<HTMLTextAreaElement>, 'onChange' | 'onFocus' | 'onBlur'> {
  value?: string;
  maxLength?: number;
  wrapperProps?: Partial<BaseInputProps>;
}

export const TextAreaStyle = 'min-h-28 resize-none';
/** Multi-line text field built on BaseInput. */
export const TextArea = ({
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
}: TextAreaProps) => {
  return (
    <BaseInput
      id={id}
      label={label}
      required={required}
      readonly={readonly}
      error={error}
      {...wrapperProps}
    >
      <textarea
        id={id}
        value={value ?? ''}
        maxLength={maxLength}
        readOnly={readonly}
        className={cn(TextAreaStyle, generateBaseInputStyle(highlight, !!error), className)}
        {...rest}
      />
    </BaseInput>
  );
};
