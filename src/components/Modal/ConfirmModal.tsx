import type { FC, ReactNode } from 'react';

import { Modal, ModalActions } from './Modal.tsx';

export interface ConfirmModalProps {
  title: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

/** Підтвердження небезпечної дії (видалення тощо). */
export const ConfirmModal: FC<ConfirmModalProps> = ({
  title,
  confirmLabel = 'OK',
  cancelLabel = 'CANCEL',
  onConfirm,
  onCancel,
}) => (
  <Modal title={title} onClose={onCancel} variant="compact">
    <ModalActions>
      <button type="button" className="neo-btn" onClick={onCancel}>{cancelLabel}</button>
      <button type="button" className="neo-btn danger" onClick={onConfirm}>{confirmLabel}</button>
    </ModalActions>
  </Modal>
);
