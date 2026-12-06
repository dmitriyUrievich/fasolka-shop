import React, { useEffect, useRef } from 'react';
import ReactDOM from 'react-dom';
import '../Modal.css';

const Modal = ({
                 isOpen,
                 onClose,
                 children,
                 shouldCloseOnOverlayClick = true,
                 ariaLabelledBy,
               }) => {
  const modalRef = useRef();
  const previousActiveRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    previousActiveRef.current = document.activeElement;

    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();  // ← не даём событию уйти в MainPage
        onClose();
      }
    };

    const handleTab = (e) => {
      if (e.key !== 'Tab' || !modalRef.current) return;
      const focusable = modalRef.current.querySelectorAll(
          'button:not(:disabled), [href], input:not(:disabled), ' +
          'select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) {
        e.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleEsc);
    document.addEventListener('keydown', handleTab);

    modalRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.removeEventListener('keydown', handleTab);
      document.body.style.overflow = prevOverflow;
      previousActiveRef.current?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return ReactDOM.createPortal(
      <div
          className="modal-overlay"
          onClick={shouldCloseOnOverlayClick ? onClose : undefined}
      >
        <div
            ref={modalRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby={ariaLabelledBy}
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
        >
          {children}
        </div>
      </div>,
      document.getElementById('modal-root') || document.body
  );
};

export default Modal;