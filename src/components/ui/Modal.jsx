import { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { useLenis } from 'lenis/react';
import { FaXmark } from 'react-icons/fa6';

// Accessible dialog: Escape and backdrop click close it, focus moves into it
// and returns to the opener, page scroll is paused while it is open.
const Modal = ({ open, onClose, title, children }) => {
    const titleId = useId();
    const closeRef = useRef(null);
    const lenis = useLenis();

    useEffect(() => {
        if (!open) return;
        const opener = document.activeElement;
        lenis?.stop();
        closeRef.current?.focus();
        const onKey = (event) => { if (event.key === 'Escape') onClose(); };
        window.addEventListener('keydown', onKey);
        return () => {
            window.removeEventListener('keydown', onKey);
            lenis?.start();
            opener?.focus?.({ preventScroll: true });
        };
    }, [open, onClose, lenis]);

    return createPortal(
        <AnimatePresence>
            {open && (
                <motion.div
                    className="modal"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    onClick={onClose}
                >
                    <motion.div
                        className="modal__panel"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby={titleId}
                        data-lenis-prevent
                        initial={{ y: 60, scale: 0.96, opacity: 0 }}
                        animate={{ y: 0, scale: 1, opacity: 1 }}
                        exit={{ y: 30, scale: 0.98, opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="modal__header">
                            <h2 id={titleId} className="modal__title">{title}</h2>
                            <button ref={closeRef} type="button" className="icon-btn" onClick={onClose} aria-label="Close">
                                <FaXmark aria-hidden="true" />
                            </button>
                        </div>
                        <div className="modal__body">{children}</div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body
    );
};

export default Modal;
