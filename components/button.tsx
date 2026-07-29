'use client';

import { HTMLAttributes } from 'react';
import { cn } from '@/utils';

export interface ButtonProps extends HTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  highlight?: boolean;
  readonly?: boolean;
  disabled?: boolean;
}

const ButtonStyle = 'px-4 py-2 rounded-md';

const generateButtonStyle = (
  variant?: ButtonProps['variant'],
  disabled?: boolean,
  highlight?: boolean
) => {
  return cn(
    ButtonStyle,
    variant === 'primary' && 'bg-primary hover:bg-primary/90 text-white',
    variant === 'secondary' && 'bg-white text-primary hover:bg-primary/10 border-primary',
    !variant &&
      highlight &&
      'ring-2 ring-offset-2 ring-primary focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500',
    disabled && 'opacity-50 cursor-not-allowed pointer-events-none'
  );
};

/** Styled button with primary/secondary variants plus highlight/readonly/disabled states. */
export const Button = ({
  children,
  variant = 'primary',
  onClick,
  className,
  highlight,
  readonly,
  disabled,
  ...rest
}: ButtonProps) => {
  return (
    <button
      onClick={readonly ? undefined : onClick}
      className={cn(
        generateButtonStyle(variant, disabled, highlight),
        className,
        readonly && 'pointer-events-none'
      )}
      {...rest}
    >
      {children}
    </button>
  );
};
