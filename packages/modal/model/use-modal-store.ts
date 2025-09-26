/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/naming-convention */
import { create } from 'zustand';

export type ModalComponent<
  P extends object = object,
  R = any,
> = React.ComponentType<
  P & {
    onProceed: (result: R) => void;
    onDismiss: () => void;
    cannotEscape?: boolean;
  }
>;

export interface ModalInstance<P extends object = object, R = any> {
  Component: ModalComponent<P, R>;
  props?: P;
  cannotEscape?: boolean;
  resolve: (value: R) => void;
  reject: (reason?: any) => void;
}

type ModalPropertiesType<T> = Omit<
  T,
  'onProceed' | 'onDismiss' | 'cannotEscape'
>;

interface ModalStore {
  modals: Array<ModalInstance<any, any>>;
  openModal: <P extends object = object, R = any>(
    component: ModalComponent<P, R>,
    properties?: ModalPropertiesType<P>,
    cannotEscape?: boolean
  ) => Promise<R>;
  closeModal: (component: ModalComponent<any, any>) => void;
  reset: () => void;
}

export const useModalStore = create<ModalStore>((set) => ({
  modals: [],
  openModal: (component, properties = {} as any, cannotEscape = false) => {
    return new Promise<any>((resolve) => {
      const modal: ModalInstance<any, any> = {
        Component: component,
        props: properties,
        cannotEscape,
        resolve: (value?: any) => {
          resolve(value);
          set((state) => ({
            modals: state.modals.filter((m) => m.Component !== component),
          }));
        },
        reject: () => {
          set((state) => ({
            modals: state.modals.filter((m) => m.Component !== component),
          }));
        },
      };

      set((state) => ({
        modals: [...state.modals, modal],
      }));
    });
  },
  closeModal: (component) => {
    set((state) => ({
      modals: state.modals.filter((modal) => modal.Component !== component),
    }));
  },
  reset: () => set({ modals: [] }),
}));

export const showGlobalModal = <P extends object = object, R = any>(
  modal: ModalComponent<P, R>,
  properties?: ModalPropertiesType<P>,
  cannotEscape?: boolean
): Promise<R> => {
  return useModalStore.getState().openModal(modal, properties, cannotEscape);
};
