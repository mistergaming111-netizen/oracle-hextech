import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { L } from '../lib/i18n';
import { Corners } from './Deco';

interface Props {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  wide?: boolean;
}

export function Modal({ open, onClose, title, children, wide }: Props) {
  useEffect(() => {
    if (!open) return;
    const on = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', on);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', on);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  // Portail vers <body> : un ancêtre animé (filter/transform) casserait le position: fixed.
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-void/85 backdrop-blur-md" onClick={onClose} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className={`hx-panel relative w-full ${wide ? 'max-w-4xl' : 'max-w-lg'}`}
          >
            <Corners />
            {/* Le défilement est à l'intérieur : les coins débordent d'un pixel et créaient des barres. */}
            <div className="max-h-[92vh] overflow-y-auto overflow-x-hidden">
            {title && (
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gold-4/50 bg-void-3/95 px-5 py-4 backdrop-blur">
                <h2 className="hx-title text-lg font-bold">{title}</h2>
                <button onClick={onClose} className="text-gold-2 transition hover:rotate-90 hover:text-gold-1" aria-label={L('Fermer', 'Close')}>
                  <X className="h-5 w-5" />
                </button>
              </div>
            )}
            {!title && (
              <button onClick={onClose} className="absolute right-3 top-3 z-20 bg-void/70 p-1.5 text-gold-2 transition hover:text-gold-1" aria-label={L('Fermer', 'Close')}>
                <X className="h-5 w-5" />
              </button>
            )}
            {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
