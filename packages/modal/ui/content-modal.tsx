'use client';

import { Button } from '@repo/ui/components/button/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@repo/ui/components/dialog';

import { cn } from '@repo/ui/lib/utilities';
import React, { useCallback, useState } from 'react';

interface ContentModalProps {
  title?: string | React.ReactNode;
  desc?: React.ReactNode;
  noDismiss?: boolean;
  noProceed?: boolean;
  dismissLabel?: string;
  proceedLabel?: string;
  cannotEscape?: boolean;
  showClose?: boolean;
  maxWidth?: 'md' | 'lg';
  onDismiss: (value?: boolean) => void;
  onProceed: (value: boolean) => void;
  containerClassName?: string;
}

const VARINAT_MAX_WIDTH = {
  md: 'max-w-[640px]',
  lg: 'max-w-[800px]',
};

const ContentModal = ({
  title,
  desc,
  noDismiss,
  noProceed,
  dismissLabel,
  proceedLabel,
  maxWidth = 'md',
  cannotEscape = false,
  onDismiss,
  onProceed,
  containerClassName = '',
}: ContentModalProps) => {
  const [open, setOpen] = useState(true);

  const onOpenChange = (_open: boolean) => {
    if (cannotEscape) return;
    setOpen(_open);
  };

  const handleConfirmed = useCallback(() => {
    setOpen(false);
    onProceed(true);
  }, [onProceed]);

  const handleClose = useCallback(() => {
    setOpen(false);
    onDismiss(false);
  }, [onDismiss]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={true}
        className={cn(
          VARINAT_MAX_WIDTH[maxWidth],
          containerClassName && containerClassName
        )}>
        <DialogHeader>
          <DialogTitle className="text-primary text-heading-xl">
            {title}
          </DialogTitle>
        </DialogHeader>
        {desc && <DialogDescription asChild>{desc}</DialogDescription>}

        <div className="flex w-full items-center justify-center gap-8">
          {!noDismiss && (
            <Button
              variant="filled"
              size="xl"
              className="flex-1"
              onClick={handleClose}
              type="button">
              {dismissLabel || '닫기'}
            </Button>
          )}
          {!noProceed && (
            <Button
              variant="filled"
              intent="primary"
              size="xl"
              className="flex-1"
              onClick={handleConfirmed}
              type="button">
              {proceedLabel || '확인'}
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ContentModal;
