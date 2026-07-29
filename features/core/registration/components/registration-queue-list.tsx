'use client';

import Image from 'next/image';
import openHandIcon from '@/assets/open-hand.svg';
import { RegistrationQueue, StaffPresence } from '../type';
import { StaffPresenceStack } from './staff-presence-stack';
import { cn } from '@/utils';

export interface RegistrationQueueListProps {
  data?: RegistrationQueue[];
  value: string;
  onChange: (value: string) => void;
  presence?: Record<string, StaffPresence[]>;
  helpRequestedIds?: Set<string>;
}

/** List of in-progress/submitted registrations; highlights the selected one and lets staff switch between them. */
export const RegistrationQueueList = ({
  value,
  data = [],
  onChange,
  presence = {},
  helpRequestedIds,
}: RegistrationQueueListProps) => {
  const handleChange = (id: string) => {
    onChange(id);
  };

  const generateLabel = (queue: RegistrationQueue) => {
    if (!!queue.first_name.trim()?.length) {
      return `${queue.first_name} ${queue.last_name}`;
    }
    return queue.id;
  };

  const generateTimeAgo = (created_at: string) => {
    const now = new Date();
    const created = new Date(created_at);
    const diff = now.getTime() - created.getTime();
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    if (days > 0) {
      return `${days} day(s) ago`;
    } else if (hours > 0) {
      return `${hours} hour(s) ago`;
    } else if (minutes > 0) {
      return `${minutes} minute(s) ago`;
    } else {
      return `${seconds} second(s) ago`;
    }
  };

  return (
    <div className="flex flex-col space-y-0 bg-white h-full overflow-auto">
      {data?.map?.((item, index) => {
        const isSelected = value === item.id;
        const isActive = !!item.active_field;
        const isSubmited = !!item.submited_at;
        const needsHelp = !!helpRequestedIds?.has(item.id);

        return (
          <div
            className={cn('w-full p-2 cursor-pointer group', index && 'border-t border-t-zinc-200')}
            key={item.id}
            onClick={() => handleChange(item.id)}
          >
            <div
              className={cn(
                isSelected ? 'bg-gray-100' : 'bg-white group-hover:bg-gray-50',
                'px-6 py-2 rounded duration-75 flex flex-col items-start w-full relative',
                needsHelp && 'animate-blink-primary'
              )}
            >
              <span
                className={cn(
                  'text-sm font-medium text-ellipsis text-nowrap w-full overflow-hidden',
                  needsHelp ? 'text-white' : 'text-zinc-600'
                )}
              >
                {generateLabel(item)}
              </span>
              <div className="flex items-center justify-between w-full">
                <span className={cn('text-xs', needsHelp ? 'text-white' : 'text-zinc-400')}>
                  {isSubmited ? 'Submitted' : 'In progress'}&nbsp;{generateTimeAgo(item.created_at)}
                </span>
                {needsHelp ? (
                  <div className="animate-pulse shrink-0" title="Needs help">
                    <Image
                      src={openHandIcon}
                      alt="Needs help"
                      width={14}
                      height={14}
                      className="brightness-0 invert"
                    />
                  </div>
                ) : (
                  <StaffPresenceStack staff={presence[item.id] ?? []} size="xs" />
                )}
              </div>
              {isActive || isSubmited ? (
                <div
                  className={cn(
                    'w-2 h-2 rounded-full absolute top-2 right-2',
                    isSubmited ? 'bg-green-500' : 'bg-primary'
                  )}
                />
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
};
