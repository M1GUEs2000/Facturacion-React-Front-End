import React, { useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

export const Modal = ({ isOpen, onClose, title, children, footer, className }: ModalProps) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const [modalWidth, setModalWidth] = useState<number | null>(null);
  const resizing = useRef<{ side: 'left' | 'right'; startX: number; startWidth: number } | null>(null);

  const startResize = useCallback((side: 'left' | 'right') => (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const width = modalRef.current?.getBoundingClientRect().width ?? 0;
    resizing.current = { side, startX: e.clientX, startWidth: width };

    const onMove = (e: MouseEvent) => {
      if (!resizing.current) return;
      const { side, startX, startWidth } = resizing.current;
      const delta = e.clientX - startX;
      const newWidth = side === 'right' ? startWidth + delta : startWidth - delta;
      setModalWidth(Math.max(320, newWidth));
    };

    const onUp = () => {
      resizing.current = null;
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
          />

          <motion.div
            ref={modalRef}
            layout
            initial={{ opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 16 }}
            transition={{ duration: 0.22, ease: "easeOut", layout: { duration: 0.22, ease: "easeOut" } }}
            style={modalWidth ? { width: modalWidth } : undefined}
            className={`relative ${modalWidth ? '' : (className ?? 'w-[95vw] md:w-[60vw]')} min-w-[320px] max-h-[82vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col`}
          >
            {/* Handle izquierdo */}
            <div
              onMouseDown={startResize('left')}
              className="absolute left-0 top-0 bottom-0 w-3 cursor-ew-resize z-10 flex items-center justify-center group"
            >
              <div className="w-0.5 h-8 bg-slate-300 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
            </div>

            {/* Handle derecho */}
            <div
              onMouseDown={startResize('right')}
              className="absolute right-0 top-0 bottom-0 w-3 cursor-ew-resize z-10 flex items-center justify-center group"
            >
              <div className="w-0.5 h-8 bg-slate-300 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
            </div>

            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 shrink-0">
              <h3 className="text-lg font-bold text-slate-900">{title}</h3>

              <button
                onClick={onClose}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-colors duration-150 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {children}
            </div>

            {footer && (
              <div className="shrink-0 px-6 py-4 border-t border-slate-100 bg-white">
                {footer}
              </div>
            )}

          </motion.div>

        </div>
      )}
    </AnimatePresence>
  );
};
