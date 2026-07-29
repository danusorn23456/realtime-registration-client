'use client';

import {
  RegistrationQueue,
  RegistrationSnapshot,
  StaffPresence,
} from '@/features/core/registration';
import { io, Socket } from 'socket.io-client';

export const staffIo: Socket<StaffIoServerToClient, StaffIoClientToServer> = io(
  process.env.NEXT_PUBLIC_SERVER_URL + '/staff',
  {
    autoConnect: false,
  }
);

export type StaffIoServerToClient = {
  registration_has_updated: (registration: RegistrationSnapshot) => void;
  registration_queue_updated: (registrationQueue: RegistrationQueue[]) => void;
  patient_leaving_session: () => void;
  staff_presence_updated: (payload: { id: string; staff: StaffPresence[] }) => void;
  staff_presence_queue_updated: (presence: Record<string, StaffPresence[]>) => void;
  help_requested: (payload: { id: string }) => void;
};

export type StaffIoClientToServer = {
  join_registrations: () => void;
  join_registration_id: (id: string) => void;
};
