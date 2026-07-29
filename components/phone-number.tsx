'use client';

import { HTMLAttributes, InputEvent } from 'react';
import { BaseInput, BaseInputProps, generateBaseInputStyle } from './base-input';

export interface PhoneNumberProps
  extends
    BaseInputProps,
    Pick<HTMLAttributes<HTMLInputElement>, 'onChange' | 'onFocus' | 'onBlur'> {
  value?: string;
  wrapperProps?: Partial<BaseInputProps>;
}

/** Phone number field built on BaseInput; strips non-digit characters as the user types. */
export const PhoneNumber = ({
  id,
  label,
  required,
  wrapperProps,
  highlight,
  value,
  error,
  readonly,
  ...rest
}: PhoneNumberProps) => {
  const handleInput = (inp: InputEvent<HTMLInputElement>) => {
    let formated = inp.currentTarget.value;
    formated = formated.replace(/[^0-9]/g, '');
    inp.currentTarget.value = formated;
  };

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
        type="text"
        maxLength={10}
        onInput={handleInput}
        readOnly={readonly}
        className={generateBaseInputStyle(highlight, !!error)}
        {...rest}
      />
    </BaseInput>
  );
};
