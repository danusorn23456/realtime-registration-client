'use client';

import {
  EmptyRegistration,
  EmptyRegistrationQueue,
  RegistrationForm,
  RegistrationHeader,
  RegistrationQueueList,
  StaffPresencePortal,
  StaffPresenceStack,
  useRegistrationForm,
} from '@/features/core/registration';

import { useStaffRegistrationIo } from '@/features/staff';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useMemo } from 'react';

/** Staff-facing screen: shows the registration queue plus the selected registration's realtime, read-only form. */
export function RegistrationTrackingScreen() {
  const { rawId } = useParams<{ rawId: string[] }>();
  const id = useMemo(() => rawId?.join('') || '', [rawId]);
  const router = useRouter();
  const searchParams = useSearchParams();
  // Mobile-only: whether the queue pane is showing instead of the form. Lives in the URL
  // (not local state) so the device/browser back button naturally returns from queue to form.
  const showQueueOnMobile = searchParams.get('view') === 'queue';
  const {
    registration,
    registrationsQueue,
    registrationErrors,
    staffPresence,
    queueStaffPresence,
    helpRequestedIds,
  } = useStaffRegistrationIo(id);
  const form = useRegistrationForm(registration);
  const setValue = form.setValues;
  const setErrors = form.setErrors;

  const navigateToRegistrationId = useCallback(
    (id: string, replace = false) => {
      const navigate = replace ? router.replace : router.push;
      navigate(`/registration/tracker/${id}`);
    },
    [router]
  );

  const handleChangeTab = useCallback(
    (id: string) => {
      navigateToRegistrationId(id);
    },
    [navigateToRegistrationId]
  );

  const handleBackToQueue = useCallback(() => {
    router.push(`/registration/tracker/${id}?view=queue`);
  }, [router, id]);

  const matched = registrationsQueue.find((q) => q.id === id);
  const hasQueues = registrationsQueue.length > 0;
  const nextQueue = registrationsQueue?.[0]?.id;

  useEffect(
    function autoMatchingQueue() {
      if (!matched && nextQueue) {
        // replace: this is an automatic redirect on load, not a user action — it shouldn't
        // create a history entry the user would have to "back" through.
        navigateToRegistrationId(nextQueue, true);
      }
    },
    [matched, nextQueue, navigateToRegistrationId]
  );

  useEffect(
    function syncRegistraion() {
      if (registration) {
        setValue(registration);
      }
      setErrors(registrationErrors);
    },
    [setValue, registration, setErrors, registrationErrors]
  );

  const BackToTabButton = (
    <div className="tablet:hidden fixed bottom-0 left-0 right-0 w-full z-20 px-8 py-4 bg-white border-t border-t-zinc-200">
      <button
        onClick={handleBackToQueue}
        className="bg-primary cursor-pointer text-white rounded-md w-full px-4 py-2"
      >
        Back to queue
      </button>
    </div>
  );

  const MainForm = (
    <>
      <RegistrationHeader data={registration} />
      <div className="w-full h-px bg-zinc-100"></div>
      <div className="h-full overflow-auto">
        <RegistrationForm readonly form={form} />
      </div>
    </>
  );

  const QueueTab = (
    <RegistrationQueueList
      value={id}
      onChange={handleChangeTab}
      data={registrationsQueue}
      presence={queueStaffPresence}
      helpRequestedIds={helpRequestedIds}
    />
  );

  return (
    <div className="flex h-full w-full max-w-7xl mx-auto pt-16">
      <StaffPresencePortal>
        <StaffPresenceStack staff={staffPresence} />
      </StaffPresencePortal>
      {/* Mobile */}
      <div
        style={{
          transform: showQueueOnMobile ? 'translateX(0%)' : 'translateX(-100%)',
        }}
        className="w-full h-full absolute tablet:hidden left-0 z-20"
      >
        {hasQueues ? QueueTab : <EmptyRegistrationQueue />}
      </div>
      {/* Desktop */}
      <div className="w-full tablet:max-w-64 desktop:max-w-xs hidden tablet:block border-r border-r-zinc-100">
        {hasQueues ? QueueTab : <EmptyRegistrationQueue />}
      </div>
      <div className="flex flex-col flex-1 w-full bg-white overflow-hidden">
        {matched ? MainForm : <EmptyRegistration />}
        {!showQueueOnMobile ? BackToTabButton : null}
      </div>
    </div>
  );
}
