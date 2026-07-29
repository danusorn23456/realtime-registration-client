'use client';

import { StaffPresence } from '../type';
import { cn } from '@/utils';

export interface StaffPresenceStackProps {
  staff: StaffPresence[];
  max?: number;
  size?: 'sm' | 'xs';
}

const SIZE_CLASS: Record<NonNullable<StaffPresenceStackProps['size']>, string> = {
  sm: 'w-7 h-7 text-[10px] border-2',
  xs: 'w-4 h-4 text-[8px] border',
};

/** Small stacked-circle cluster (one color per staff socket) showing who's currently watching a registration. */
export const StaffPresenceStack = ({ staff, max = 5, size = 'sm' }: StaffPresenceStackProps) => {
  if (!staff?.length) return null;

  const visible = staff.slice(0, max);
  const overflow = staff.length - visible.length;
  const sizeClass = SIZE_CLASS[size];
  const isXs = size === 'xs';

  return (
    <div className="flex items-center -space-x-2" title={`${staff.length} staff watching`}>
      {visible.map((s, index) => (
        <div
          key={s.socketId}
          style={{ backgroundColor: s.color }}
          className={cn(
            sizeClass,
            'rounded-full border-white shrink-0 flex items-center justify-center font-medium text-white uppercase',
            'animate-avatar-in transition-opacity duration-300 ease-in-out',
            isXs && overflow > 0 && index === visible.length - 1 && 'opacity-50'
          )}
        >
          {s.socketId.charAt(0)}
        </div>
      ))}
      {overflow > 0 && !isXs && (
        <div
          className={cn(
            sizeClass,
            'rounded-full border-white bg-zinc-300 text-zinc-700 shrink-0 flex items-center justify-center font-medium',
            'animate-avatar-in'
          )}
        >
          +{overflow}
        </div>
      )}
    </div>
  );
};
