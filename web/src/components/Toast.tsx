import { useCallback, useEffect, useState } from 'react';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

interface ToastProps {
  message: string;
  type?: ToastType;
  onClose: () => void;
  duration?: number;
}

type ToastEventDetail = {
  message: string;
  type?: ToastType;
  duration?: number;
};

const GLOBAL_TOAST_EVENT = 'vidyanexus:toast';

export function notifyToast(detail: ToastEventDetail) {
  // Window errors can fire while React is rendering another component.
  queueMicrotask(() => {
    window.dispatchEvent(new CustomEvent<ToastEventDetail>(GLOBAL_TOAST_EVENT, { detail }));
  });
}

export function GlobalToastHost() {
  const [toast, setToast] = useState<ToastEventDetail | null>(null);
  const closeToast = useCallback(() => setToast(null), []);

  useEffect(() => {
    const onToast = (event: Event) => {
      const detail = (event as CustomEvent<ToastEventDetail>).detail;
      if (!detail?.message) return;
      setToast({
        message: detail.message,
        type: detail.type ?? 'info',
        duration: detail.duration,
      });
    };
    window.addEventListener(GLOBAL_TOAST_EVENT, onToast);
    return () => window.removeEventListener(GLOBAL_TOAST_EVENT, onToast);
  }, []);

  useEffect(() => {
    const nativeAlert = window.alert;
    window.alert = (message?: unknown) => {
      notifyToast({
        message: String(message ?? ''),
        type: 'error',
      });
    };
    return () => {
      window.alert = nativeAlert;
    };
  }, []);

  useEffect(() => {
    const onUnhandledRejection = (event: PromiseRejectionEvent) => {
      const reason = event.reason;
      const message =
        reason instanceof Error
          ? reason.message
          : typeof reason === 'string'
            ? reason
            : 'Something went wrong. Please try again.';
      notifyToast({ message, type: 'error', duration: 8000 });
    };
    const onWindowError = (event: ErrorEvent) => {
      notifyToast({
        message: event.message || 'Something went wrong. Please try again.',
        type: 'error',
        duration: 8000,
      });
    };

    window.addEventListener('unhandledrejection', onUnhandledRejection);
    window.addEventListener('error', onWindowError);
    return () => {
      window.removeEventListener('unhandledrejection', onUnhandledRejection);
      window.removeEventListener('error', onWindowError);
    };
  }, []);

  if (!toast) return null;

  return (
    <Toast
      message={toast.message}
      type={toast.type}
      duration={toast.duration}
      onClose={closeToast}
    />
  );
}

const icons = {
  success: CheckCircle,
  error: AlertCircle,
  info: Info,
  warning: AlertTriangle
};

const styles = {
  success: 'bg-white border-l-4 border-l-[var(--vn-color-success-500)] text-[var(--vn-text-strong)]',
  error: 'bg-white border-l-4 border-l-[var(--vn-color-error-500)] text-[var(--vn-text-strong)]',
  info: 'bg-white border-l-4 border-l-[var(--vn-color-primary-700)] text-[var(--vn-text-strong)]',
  warning: 'bg-white border-l-4 border-l-[var(--vn-color-warning-500)] text-[var(--vn-text-strong)]'
};

const iconColors = {
  success: 'text-[var(--vn-color-success-500)]',
  error: 'text-[var(--vn-color-error-500)]',
  info: 'text-[var(--vn-color-primary-700)]',
  warning: 'text-[var(--vn-color-warning-500)]'
};

export default function Toast({ message, type = 'info', onClose, duration = 5000 }: ToastProps) {
  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  const Icon = icons[type];

  return (
    <div
      className={`
        fixed top-6 left-1/2 z-[9999] w-[calc(100vw-32px)] max-w-xl -translate-x-1/2
        flex items-start gap-3 px-5 py-4 rounded-2xl border border-[var(--vn-border-subtle)]
        shadow-[var(--vn-shadow-overlay)]
        animate-slide-in-right
        ${styles[type]}
      `}
      role="alert"
      aria-live="assertive"
    >
      <Icon className={`mt-0.5 h-5 w-5 flex-shrink-0 ${iconColors[type]}`} />
      <p className="min-w-0 flex-1 whitespace-pre-wrap break-words text-sm font-semibold leading-6">{message}</p>
      <button
        onClick={onClose}
        className="flex-shrink-0 rounded-lg p-1 transition-colors hover:bg-[var(--vn-surface-muted)]"
        aria-label="Close notification"
      >
        <X className="h-4 w-4 text-[var(--vn-text-muted)]" />
      </button>
    </div>
  );
}
