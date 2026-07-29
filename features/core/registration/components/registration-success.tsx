'use client';

import { Button } from '@/components';
import { RegistrationFormValues } from '../type';

export interface RegistrationSuccessProps {
  data: RegistrationFormValues;
  onNewRegistration?: () => void;
}

/** Full-page state shown to the patient once their registration is submitted — replaces the form entirely. Mock UI, pending final design. */
export const RegistrationSuccess = ({ data, onNewRegistration }: RegistrationSuccessProps) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center text-center px-8 space-y-1">
      <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
        <svg
          className="w-8 h-8 text-green-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h2 className="text-2xl font-bold text-primary">Registration submitted</h2>
      <p className="text-sm text-zinc-500 max-w-xs">
        Your registration <span className="font-medium text-zinc-700">{data.id}</span> has been
        received at {data.submited_at}.
      </p>
      {onNewRegistration && (
        <Button onClick={onNewRegistration} className="mt-4">
          New registration
        </Button>
      )}
    </div>
  );
};
