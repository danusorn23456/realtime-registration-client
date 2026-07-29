'use client';

import { useMemo } from 'react';
import { useRegistrationProgress } from '../hooks/use-registration-progress';
import { RegistrationFormValues } from '../type';
import { cn } from '@/utils';

export interface RegistrationHeaderProps {
  data: RegistrationFormValues;
  tracking?: boolean;
  staffWatchingCount?: number;
  onRequestHelp?: () => void;
  isHelpOnCooldown?: boolean;
}

/** Header bar showing reference id, submission status, a progress bar for required-field completion, and (optionally) staff-watching status / a "call staff for help" button. */
export const RegistrationHeader = ({
  data,
  tracking,
  staffWatchingCount,
  onRequestHelp,
  isHelpOnCooldown,
}: RegistrationHeaderProps) => {
  const { total_required_fields, completed_field, progress_percentage } =
    useRegistrationProgress(data);

  const progressColor = useMemo(() => {
    const numberOfPercent = +progress_percentage;
    if (+numberOfPercent === 100) {
      return 'bg-green-500';
    } else if (+numberOfPercent > 50) {
      return 'bg-yellow-400';
    } else {
      return 'bg-orange-400';
    }
  }, [progress_percentage]);

  return (
    <div className="bg-white px-4 tablet:px-8 py-4 flex relative">
      <div className="flex flex-col w-full">
        <div className="w-full bg-zinc-200 absolute top-0 left-0">
          <div
            className={cn('h-1 duration-100', progressColor)}
            style={{ width: `${progress_percentage}%` }}
          ></div>
        </div>
        <h2 className="text-xl font-bold text-primary">
          {tracking ? 'Tracking' : ''} Patient Registration Form
        </h2>
        <div className="flex flex-col">
          <p className="text-sm text-zinc-600">
            Reference id :<span>{data.id}</span>
          </p>
          <p className="text-xs text-zinc-500">
            {data.submited_at ? (
              `Submitted at : ${data.submited_at}`
            ) : (
              <span>
                {completed_field}/{total_required_fields} required field are valid
              </span>
            )}
          </p>
          {staffWatchingCount ? (
            <p className="text-xs text-zinc-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              {staffWatchingCount} staff {staffWatchingCount === 1 ? 'is' : 'are'} watching this
              registration
            </p>
          ) : (
            onRequestHelp && (
              <button
                type="button"
                onClick={onRequestHelp}
                disabled={isHelpOnCooldown}
                className="mt-1 self-start text-xs font-medium text-primary underline cursor-pointer disabled:text-zinc-300 disabled:no-underline disabled:cursor-not-allowed"
              >
                Call staff for help
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
};
