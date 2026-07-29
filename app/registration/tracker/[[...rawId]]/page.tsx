'use client';

import dynamic from 'next/dynamic';

const RegistrationTrackingScreen = dynamic(
  () =>
    import('@/views/registration-tracking-section').then((mod) => mod.RegistrationTrackingScreen),
  { ssr: false }
);

/** `/registration/tracker/[id]` route: client-only-loads and renders the staff tracking screen. */
export default function RegistrationFormPage() {
  return <RegistrationTrackingScreen />;
}
