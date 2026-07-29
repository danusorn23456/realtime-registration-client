'use client';

import { ReactNode } from 'react';
import { cn } from '@/utils';

export interface BaseInputProps {
  id: string;
  label: string;
  error?: string | ReactNode;
  placeholder?: string;
  required?: boolean;
  className?: string;
  readonly?: boolean;
  highlight?: boolean;
}

export const BaseInputStyle =
  'text-sm placeholder-zinc-400 w-full border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary rounded-md shadow-xs appearance-none';
export const BaseInputWrapperStyle = 'flex flex-col space-y-1 w-full';
export const generateBaseInputStyle = (highlight?: boolean, error?: boolean) => {
  return cn(
    BaseInputStyle,
    error && 'border-red-500 focus:ring-red-500 focus:border-red-500',
    !error && highlight && 'ring-primary ring-1 border-primary'
  );
};

/** Shared field wrapper: renders label, required marker, error text, and highlight/readonly styling around any input control. */
export const BaseInput = ({
  children,
  className,
  error,
  readonly,
  ...rest
}: BaseInputProps & { children: ReactNode }) => {
  return (
    <div className={cn(BaseInputWrapperStyle, readonly && 'pointer-events-none', className)}>
      <label className="text-zinc-700 font-medium text-sm" htmlFor={rest.id}>
        {rest.label}
        {rest.required && <span className="pl-1 text-red-600">*</span>}
      </label>
      {children}
      {error ? <span className="text-xs text-red-600">{error}</span> : null}
    </div>
  );
};
