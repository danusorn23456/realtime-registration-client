'use client';

/** Placeholder shown when there are no registration queues to list. */
export const EmptyRegistrationQueue = () => {
  return (
    <div className="w-full h-full bg-white flex items-center justify-center">
      <p className="text-sm font-medium text-zinc-400">No registration queues right now.</p>
    </div>
  );
};
