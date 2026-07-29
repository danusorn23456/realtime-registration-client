'use client';

import { useEffect } from 'react';
import {
  defaultRegistrationFormValues,
  RegistrationForm,
  RegistrationHeader,
  RegistrationSuccess,
  RegistrationValues,
  StaffPresencePortal,
  StaffPresenceStack,
  useRegistrationForm,
} from '@/features/registration';
import { usePatientRegistrationIo } from '../hooks/use-patient-registration-io';

/** Patient-facing screen: hosts the registration form, syncs edits realtime via `usePatientRegistrationIo`, and handles submission. */
export const PatientRegistrationScreen = () => {
  const {
    id = '',
    updateRegistrationValues,
    updateRegistrationErrors,
    setActiveField,
    submitRegistration,
    startNewRegistration,
    requestHelp,
    isHelpOnCooldown,
    staffPresence,
  } = usePatientRegistrationIo();
  const form = useRegistrationForm();

  useEffect(() => {
    if (id) form.setValues({ id });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only needs to sync once the socket hands us an id
  }, [id]);

  const handleValuesChange = (updatedValues: Partial<RegistrationValues>) => {
    updateRegistrationValues(updatedValues);
    form.setValues(updatedValues);
  };

  const handleActiveFieldChange = (fieldId: string) => {
    setActiveField(fieldId);
    form.setValues({ active_field: fieldId });
  };

  const handleSubmit = () => {
    form.setValues({
      active_field: '',
      submited_at: new Date().toUTCString(),
    });
    submitRegistration();
  };

  const handleNewRegistration = () => {
    startNewRegistration();
    form.setValues({ ...defaultRegistrationFormValues, submited_at: undefined });
    form.setErrors({});
  };

  const isSubmitted = !!form.values.submited_at;
  const hasStaffWatching = staffPresence.length > 0;

  if (isSubmitted) {
    return (
      <div className="flex h-full w-full mx-auto">
        {hasStaffWatching && (
          <StaffPresencePortal>
            <StaffPresenceStack staff={staffPresence} />
          </StaffPresencePortal>
        )}
        <RegistrationSuccess data={form.values} onNewRegistration={handleNewRegistration} />
      </div>
    );
  }

  return (
    <div className="flex h-full w-full max-w-7xl mx-auto pt-16">
      {hasStaffWatching && (
        <StaffPresencePortal>
          <StaffPresenceStack staff={staffPresence} />
        </StaffPresencePortal>
      )}
      <div className="flex flex-col flex-1 w-full bg-white overflow-hidden">
        <RegistrationHeader
          data={form.values}
          staffWatchingCount={staffPresence.length}
          onRequestHelp={requestHelp}
          isHelpOnCooldown={isHelpOnCooldown}
        />
        <div className="w-full h-px bg-zinc-100"></div>
        <div className="h-full overflow-auto">
          <RegistrationForm
            onSubmit={handleSubmit}
            form={form}
            onValuesChange={handleValuesChange}
            onActiveFieldChange={handleActiveFieldChange}
            onErrorsChange={updateRegistrationErrors}
          />
        </div>
      </div>
    </div>
  );
};
