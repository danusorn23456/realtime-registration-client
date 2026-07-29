'use client';

import dynamic from 'next/dynamic';

const PatientRegistrationScreen = dynamic(
  () => import('@/views/patient-registration-section').then((mod) => mod.PatientRegistrationScreen),
  { ssr: false }
);

/** `/registration/form` route: client-only-loads and renders the patient registration screen. */
export default function RegistrationFormPage() {
  return <PatientRegistrationScreen />;
}
