'use client';

import {
  RegistrationValues,
  StaffPresence,
  UseRegistrationFormErrors,
} from '@/features/core/registration';
import { createPatientIo } from '../services/patient-io';
import { useEffect, useRef, useState } from 'react';

const socket = createPatientIo();
const HELP_REQUEST_COOLDOWN_MS = 5000;

/**
 * Connects this patient's browser to the realtime server.
 * On connect, it asks the server to create a new registration
 * and gets back an id. Call `updateRegistrationValues` to send
 * field edits, `setActiveField` for focus tracking, and
 * `submitRegistration` on submit.
 */
export const usePatientRegistrationIo = () => {
  const [, setIsConnected] = useState(socket.connected);
  const socketRef = useRef(socket);
  const [id, setId] = useState('');
  const [staffPresence, setStaffPresence] = useState<StaffPresence[]>([]);
  const [isHelpOnCooldown, setIsHelpOnCooldown] = useState(false);
  const helpOnCooldownRef = useRef(false);

  const updateRegistrationValues = (values: Partial<RegistrationValues>) => {
    socketRef.current.emit('update_registration_values', values);
  };

  const updateRegistrationErrors = (errors: UseRegistrationFormErrors) => {
    socketRef.current.emit('update_registration_errors', errors);
  };

  const setActiveField = (fieldId: string) => {
    socketRef.current.emit('set_active_field', fieldId);
  };

  const submitRegistration = () => {
    socketRef.current.emit('submit_registration');
  };

  const startNewRegistration = () => {
    socketRef.current.disconnect();
    socketRef.current.connect();
  };

  const requestHelp = () => {
    if (helpOnCooldownRef.current) return;
    helpOnCooldownRef.current = true;
    setIsHelpOnCooldown(true);
    socketRef.current.emit('request_help');
    setTimeout(() => {
      helpOnCooldownRef.current = false;
      setIsHelpOnCooldown(false);
    }, HELP_REQUEST_COOLDOWN_MS);
  };

  useEffect(() => {
    socket.connect();
    socketRef.current = socket;

    function onConnect() {
      setId(socket.id || '');
      setIsConnected(true);
      socket.emit('create_registration');
    }

    function onDisconnect() {
      setIsConnected(false);
    }

    function onStaffWatchingUpdated(staff: StaffPresence[]) {
      setStaffPresence(staff);
    }

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('staff_watching_updated', onStaffWatchingUpdated);

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('staff_watching_updated', onStaffWatchingUpdated);
    };
  }, []);

  return {
    updateRegistrationValues,
    updateRegistrationErrors,
    setActiveField,
    submitRegistration,
    startNewRegistration,
    requestHelp,
    isHelpOnCooldown,
    id,
    staffPresence,
  };
};
