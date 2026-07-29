'use client';

import Image from 'next/image';

/** Placeholder shown when no registration matches the current selection. */
export const EmptyRegistration = () => {
  return (
    <div className="w-full bg-white h-full p-12 flex flex-col justify-center items-center space-y-4 overflow-auto">
      <Image
        loading="eager"
        src="/empty-box.png"
        alt="No registration found"
        width={200}
        height={200}
      />
      <div className="text-lg text-zinc-400">No registration right now.</div>
    </div>
  );
};
