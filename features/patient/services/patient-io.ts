'use client';

import {
  RegistrationValues,
  StaffPresence,
  UseRegistrationFormErrors,
} from '@/features/core/registration';
import { io, Socket } from 'socket.io-client';

export const createPatientIo = (): Socket<PatientIoServerToClient, PatientIoClientToServer> => {
  return io(process.env.NEXT_PUBLIC_SERVER_URL + '/patient', {
    autoConnect: false,
  });
};

export type PatientIoServerToClient = {
  connected: () => void;
  staff_watching_updated: (staff: StaffPresence[]) => void;
};

export type PatientIoClientToServer = {
  create_registration: () => void;
  update_registration_values: (values: Partial<RegistrationValues>) => void;
  update_registration_errors: (errors: UseRegistrationFormErrors) => void;
  set_active_field: (fieldId: string) => void;
  submit_registration: () => void;
  request_help: () => void;
};
