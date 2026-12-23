import { type FC, type ReactNode, useEffect, useId } from 'react';
import { createPortal } from 'react-dom';

import './Modal.css';

export type ModalVariant = 'default' | 'compact' | 'scroll';

export interface ModalProps {
  title: ReactNode;
  /** Викликається на клік по фону, Escape та з кнопок усередині. */
  onClose: () => void;
  /** compact — вузьке вікно підтвердження; scroll — довгий вміст із прокруткою. */
  variant?: ModalVariant;
  children?: ReactNode;
}

/**
 * Єдине модальне вікно застосунку: фон-перекриття, закриття по фону та Escape,
 * блокування прокрутки сторінки, aria-атрибути. Рендериться в document.body.
 */
export const Modal: FC<ModalProps> = ({ title, onClose, variant = 'default', children }) => {
  const titleId = useId();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return createPortal(
    <div className="neo-modal-overlay" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`neo-modal neo-modal--${variant}`}
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id={titleId} className="neo-modal__title">{title}</h2>
        {children}
      </div>
    </div>,
    document.body,
  );
};

/** Ряд кнопок унизу модального вікна. */
export const ModalActions: FC<{ children: ReactNode }> = ({ children }) => (
  <div className="neo-modal-actions">{children}</div>
);
