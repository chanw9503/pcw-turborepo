'use client';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@repo/ui/components/alert-dialog';
import React, { useCallback, useState } from 'react';

interface AlertModalProperties {
  title?: string;
  desc?: React.ReactNode | string;
  bottom?: React.ReactNode;
  noDismiss?: boolean;
  noProceed?: boolean;
  dismissLabel?: string;
  proceedLabel?: string;
  cannotEscape?: boolean;
  onDismiss: (value?: boolean) => void;
  onProceed: (value: boolean) => void;
}

const AlertModal = ({
  title = '',
  desc = '',
  bottom = '',
  noDismiss,
  noProceed,
  dismissLabel,
  proceedLabel,
  cannotEscape = false,
  onDismiss,
  onProceed,
}: AlertModalProperties) => {
  const [open, setOpen] = useState(true);

  const onOpenChange = (_open: boolean) => {
    if (cannotEscape) return;
    setOpen(_open);

    if (!_open) {
      onDismiss?.();
    }
  };

  const handleConfirm = useCallback(() => {
    setOpen(false);
    onProceed?.(true);
  }, [onProceed]);

  const handleClose = useCallback(() => {
    setOpen(false);
    onDismiss?.();
  }, [onDismiss]);

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="bg-white max-w-xs sm:max-w-xs">
        <AlertDialogHeader>
          {title ? (
            <AlertDialogTitle className="whitespace-pre-line">
              {title}
            </AlertDialogTitle>
          ) : (
            <AlertDialogTitle className="sr-only">Alert</AlertDialogTitle>
          )}
          {desc && (
            <AlertDialogDescription className="whitespace-pre-line">
              {desc}
            </AlertDialogDescription>
          )}
          {bottom && (
            <p className="text-body-md font-bold tracking-[-0.2px]">{bottom}</p>
          )}
        </AlertDialogHeader>

        <AlertDialogFooter className="flex w-full items-center justify-center gap-8">
          {!noDismiss && (
            <AlertDialogCancel className="flex-1" onClick={handleClose}>
              {dismissLabel || '닫기'}
            </AlertDialogCancel>
          )}
          {!noProceed && (
            <AlertDialogAction className="flex-1" onClick={handleConfirm}>
              {proceedLabel || '확인'}
            </AlertDialogAction>
          )}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default AlertModal;
