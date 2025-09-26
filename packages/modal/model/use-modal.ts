/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/naming-convention */

import { useModalStore, ModalComponent } from './use-modal-store';

const useModal = () => {
  const openModal = useModalStore((state) => state.openModal);

  const showModal = <P extends object, R = any>(
    Component: ModalComponent<P, R>,
    properties?: Omit<P, 'onProceed' | 'onDismiss' | 'cannotEscape'>,
    cannotEscape?: boolean
  ): Promise<R> => {
    if (!openModal) {
      return Promise.reject(new Error('Modal store is not initialized'));
    }
    return openModal(Component, properties, cannotEscape);
  };

  return { showModal };
};

export default useModal;
