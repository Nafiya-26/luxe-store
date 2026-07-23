import { AnimatePresence, motion } from 'framer-motion';
import { FiAlertCircle, FiCheckCircle, FiInfo, FiX } from 'react-icons/fi';
import { useToast } from '@/hooks/useToast';
import type { ToastType } from '@/types';

const iconMap: Record<ToastType, JSX.Element> = {
  success: <FiCheckCircle className="text-emerald-400" />,
  error: <FiAlertCircle className="text-rose-400" />,
  info: <FiInfo className="text-sky-400" />,
};

export function ToastContainer() {
  const { toasts, removeToast } = useToast();

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[100] flex w-full max-w-sm flex-col gap-2">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 60 }}
            className="glass pointer-events-auto flex items-center gap-3 rounded-xl px-4 py-3 shadow-glass"
            role="status"
          >
            <span className="text-lg">{iconMap[toast.type]}</span>
            <p className="flex-1 text-sm">{toast.message}</p>
            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={() => removeToast(toast.id)}
              className="text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
            >
              <FiX />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}