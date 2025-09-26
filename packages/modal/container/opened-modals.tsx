'use client';

import { useModalStore } from '../model/use-modal-store';

const OpenedModals = () => {
  const modals = useModalStore((state) => state?.modals || []);

  if (!modals || modals.length === 0) {
    return null;
  }

  return (
    <>
      {modals.map((modal, index) => {
        const { Component, props } = modal;

        return (
          <Component
            key={Component.displayName || index}
            {...props}
            onProceed={modal.resolve}
            onDismiss={modal.reject}
          />
        );
      })}
    </>
  );
};

export default OpenedModals;
