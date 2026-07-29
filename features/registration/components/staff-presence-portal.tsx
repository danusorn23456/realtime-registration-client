'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export interface StaffPresencePortalProps {
  children: React.ReactNode;
  targetId?: string;
}

/**
 * Portals its children into `#staff-presence-slot` in the root navbar (see app/layout.tsx) —
 * the navbar lives outside any feature's own component tree, so this is the only way for the
 * staff tracking screen to render into it.
 */
export const StaffPresencePortal = ({
  children,
  targetId = 'staff-presence-slot',
}: StaffPresencePortalProps) => {
  const [target, setTarget] = useState<Element | null>(null);

  useEffect(() => {
    // the navbar slot only exists in the DOM once the root layout has mounted, so it can't be
    // read during render — this is exactly the "sync with an external system" case effects exist for.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTarget(document.getElementById(targetId));
  }, [targetId]);

  if (!target) return null;
  return createPortal(children, target);
};
