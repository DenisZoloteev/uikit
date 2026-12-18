import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';

export default function Modal({ open, onClose, title, children, footer, width = 480 }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose?.();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="uk-modal__overlay"
      onMouseDown={(e) => e.target === e.currentTarget && onClose?.()}
    >
      <div className="uk-modal" style={{ maxWidth: width }} role="dialog" aria-modal="true">
        <header className="uk-modal__header">
          <h3 className="uk-modal__title">{title}</h3>
          <button className="uk-modal__close" onClick={onClose} aria-label="Закрыть">×</button>
        </header>
        <div className="uk-modal__body">{children}</div>
        {footer && <footer className="uk-modal__footer">{footer}</footer>}
      </div>
    </div>,
    document.body
  );
}
