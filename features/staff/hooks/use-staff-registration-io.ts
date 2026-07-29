'use client';

import {
  defaultRegistrationFormValues,
  RegistrationFormValues,
  RegistrationQueue,
  RegistrationSnapshot,
  StaffPresence,
  UseRegistrationFormErrors,
} from '@/features/core/registration';
import { staffIo as socket } from '../services/staff-io';
import { readCachedJson } from '@/utils';
import { useCallback, useEffect, useRef, useState } from 'react';

const HELP_REQUEST_BLINK_MS = 3000;

/**
 * Connects the staff dashboard to the realtime server.
 * Listens for updates to the selected registration and to the
 * queue of all registrations, and saves the latest data to
 * localStorage so it survives a page refresh.
 */
export const useStaffRegistrationIo = (id?: string) => {
  const [registration, setRegistration] = useState<RegistrationFormValues>(() =>
    readCachedJson('registration', defaultRegistrationFormValues)
  );

  const [registrationsQueue, setRegistrationsQueue] = useState<RegistrationQueue[]>(() =>
    readCachedJson('registrationsQueue', [])
  );

  const [registrationErrors, setRegistrationErrors] = useState<UseRegistrationFormErrors>({});

  const [, setIsConnected] = useState(socket.connected);
  const [loading, setLoading] = useState(true);

  const [staffPresence, setStaffPresence] = useState<StaffPresence[]>([]);
  const [queueStaffPresence, setQueueStaffPresence] = useState<Record<string, StaffPresence[]>>({});

  const [helpRequestedIds, setHelpRequestedIds] = useState<Set<string>>(new Set());
  const helpRequestTimeoutsRef = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  useEffect(() => {
    const timeouts = helpRequestTimeoutsRef.current;
    return () => {
      Object.values(timeouts).forEach(clearTimeout);
    };
  }, []);

  // reset presence during render (not in the effect below) when switching to a different
  // registration id, so the previous room's staff dots don't linger until a fresh event arrives
  const [presenceForId, setPresenceForId] = useState(id);
  if (presenceForId !== id) {
    setPresenceForId(id);
    setStaffPresence([]);
  }

  const cacheState = useCallback(() => {
    localStorage.setItem('registration', JSON.stringify(registration));
    localStorage.setItem('registrationsQueue', JSON.stringify(registrationsQueue));
  }, [registration, registrationsQueue]);

  useEffect(() => {
    socket.connect();

    function onConnect() {
      setLoading(false);
      setIsConnected(true);
    }

    function onDisconnect() {
      setIsConnected(false);
    }

    function onRegistrationHasUpdated(snapshot: RegistrationSnapshot) {
      const { values, errors, ...meta } = snapshot;
      setRegistration({ ...meta, ...values });
      setRegistrationErrors(errors);
    }

    function onRegistrationQueueUpdated(registrations: RegistrationQueue[]) {
      setRegistrationsQueue(registrations);
    }

    function onStaffPresenceUpdated(payload: { id: string; staff: StaffPresence[] }) {
      if (payload.id === id) setStaffPresence(payload.staff);
    }

    function onStaffPresenceQueueUpdated(presence: Record<string, StaffPresence[]>) {
      setQueueStaffPresence(presence);
    }

    function onHelpRequested(payload: { id: string }) {
      setHelpRequestedIds((prev) => new Set(prev).add(payload.id));

      clearTimeout(helpRequestTimeoutsRef.current[payload.id]);
      helpRequestTimeoutsRef.current[payload.id] = setTimeout(() => {
        setHelpRequestedIds((prev) => {
          const next = new Set(prev);
          next.delete(payload.id);
          return next;
        });
        delete helpRequestTimeoutsRef.current[payload.id];
      }, HELP_REQUEST_BLINK_MS);
    }

    if (id) {
      socket.emit('join_registration_id', id);
    } else {
      socket.emit('join_registrations');
    }

    socket.on('registration_queue_updated', onRegistrationQueueUpdated);
    socket.on('registration_has_updated', onRegistrationHasUpdated);
    socket.on('staff_presence_updated', onStaffPresenceUpdated);
    socket.on('staff_presence_queue_updated', onStaffPresenceQueueUpdated);
    socket.on('help_requested', onHelpRequested);
    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);

    return () => {
      socket.off('registration_queue_updated', onRegistrationQueueUpdated);
      socket.off('registration_has_updated', onRegistrationHasUpdated);
      socket.off('staff_presence_updated', onStaffPresenceUpdated);
      socket.off('staff_presence_queue_updated', onStaffPresenceQueueUpdated);
      socket.off('help_requested', onHelpRequested);
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
    };
  }, [id]);

  useEffect(() => {
    cacheState();
  }, [cacheState]);

  return {
    registration,
    registrationsQueue,
    registrationErrors,
    loading,
    staffPresence,
    queueStaffPresence,
    helpRequestedIds,
  };
};
