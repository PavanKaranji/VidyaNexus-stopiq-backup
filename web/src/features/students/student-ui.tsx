import type {
  ButtonHTMLAttributes,
  HTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react';
import { Loader2, X } from 'lucide-react';

function cx(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(' ');
}

export function StudentPageHero({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  actions?: ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-[rgba(148,163,184,0.18)] bg-[linear-gradient(135deg,rgba(255,255,255,0.96),rgba(239,246,255,0.92),rgba(245,243,255,0.92))] p-5 shadow-[var(--vn-shadow-card)] lg:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          {eyebrow ? (
            <div className="mb-3 inline-flex items-center rounded-full bg-[rgba(37,99,235,0.08)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--vn-color-primary-700)]">
              {eyebrow}
            </div>
          ) : null}
          <h1 className="text-2xl font-bold tracking-[-0.03em] text-[var(--vn-text-strong)] lg:text-3xl">
            {title}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--vn-text-muted)]">
            {description}
          </p>
        </div>
        {actions ? <div className="flex flex-wrap items-center gap-3">{actions}</div> : null}
      </div>
    </div>
  );
}

export function StudentCard({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cx(
        'rounded-3xl border border-[rgba(148,163,184,0.18)] bg-white shadow-[var(--vn-shadow-card)]',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function StudentCardHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[rgba(226,232,240,0.9)] px-5 py-4 lg:px-6">
      <div>
        <h2 className="text-base font-semibold tracking-[-0.02em] text-[var(--vn-text-strong)]">{title}</h2>
        {description ? <p className="mt-1 text-sm text-[var(--vn-text-muted)]">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}

export function StudentMetricCard({
  label,
  value,
  hint,
  tone = 'default',
}: {
  label: string;
  value: string;
  hint?: string;
  tone?: 'default' | 'accent' | 'success';
}) {
  const toneClass =
    tone === 'accent'
      ? 'bg-[linear-gradient(135deg,rgba(37,99,235,0.08),rgba(79,70,229,0.1))]'
      : tone === 'success'
        ? 'bg-[linear-gradient(135deg,rgba(22,163,74,0.08),rgba(187,247,208,0.35))]'
        : 'bg-[var(--vn-surface-card)]';

  return (
    <StudentCard className={cx('p-4', toneClass)}>
      <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--vn-text-muted)]">{label}</div>
      <div className="mt-2 text-[28px] font-semibold tracking-[-0.03em] text-[var(--vn-text-strong)]">{value}</div>
      {hint ? <div className="mt-2 text-sm text-[var(--vn-text-muted)]">{hint}</div> : null}
    </StudentCard>
  );
}

export function StudentBadge({
  children,
  tone = 'neutral',
}: {
  children: ReactNode;
  tone?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}) {
  const toneClass =
    tone === 'primary'
      ? 'bg-[rgba(37,99,235,0.1)] text-[var(--vn-color-primary-700)]'
      : tone === 'success'
        ? 'bg-[rgba(22,163,74,0.1)] text-[var(--vn-color-success-600)]'
        : tone === 'warning'
          ? 'bg-[rgba(217,119,6,0.1)] text-[var(--vn-color-warning-600)]'
          : tone === 'danger'
            ? 'bg-[rgba(220,38,38,0.1)] text-[var(--vn-color-error-600)]'
            : 'bg-[var(--vn-surface-muted)] text-[var(--vn-text-muted)]';

  return (
    <span className={cx('inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold', toneClass)}>
      {children}
    </span>
  );
}

export function StudentButton({
  children,
  className,
  tone = 'primary',
  loading = false,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: 'primary' | 'secondary' | 'ghost' | 'danger';
  loading?: boolean;
}) {
  const toneClass =
    tone === 'primary'
      ? 'border border-[var(--vn-color-primary-600)] bg-[var(--vn-color-primary-600)] text-white hover:bg-[var(--vn-color-primary-700)] hover:border-[var(--vn-color-primary-700)]'
      : tone === 'secondary'
        ? 'border border-[rgba(37,99,235,0.18)] bg-[rgba(37,99,235,0.06)] text-[var(--vn-color-primary-700)] hover:bg-[rgba(37,99,235,0.1)]'
        : tone === 'danger'
          ? 'border border-[rgba(220,38,38,0.12)] bg-[rgba(220,38,38,0.08)] text-[var(--vn-color-error-600)] hover:bg-[rgba(220,38,38,0.12)]'
          : 'border border-[rgba(148,163,184,0.18)] bg-white text-[var(--vn-text-default)] hover:bg-[var(--vn-surface-muted)]';

  return (
    <button
      className={cx(
        'inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60',
        toneClass,
        className,
      )}
      {...props}
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
      {children}
    </button>
  );
}

export function StudentField({
  label,
  hint,
  error,
  required,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="text-sm font-semibold text-[var(--vn-text-default)]">
          {label}
          {required ? <span className="ml-1 text-[var(--vn-color-error-600)]">*</span> : null}
        </span>
        {hint ? <span className="text-xs text-[var(--vn-text-muted)]">{hint}</span> : null}
      </div>
      {children}
      {error ? <div className="mt-2 text-xs font-medium text-[var(--vn-color-error-600)]">{error}</div> : null}
    </label>
  );
}

export function StudentInput({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cx(
        'h-12 w-full rounded-2xl border border-[rgba(148,163,184,0.18)] bg-white px-4 text-sm text-[var(--vn-text-default)] outline-none transition-all placeholder:text-[rgba(100,116,139,0.72)] focus:border-[var(--vn-color-primary-600)] focus:ring-4 focus:ring-[rgba(37,99,235,0.12)]',
        className,
      )}
      {...props}
    />
  );
}

export function StudentSelect({
  className,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cx(
        'h-12 w-full rounded-2xl border border-[rgba(148,163,184,0.18)] bg-white px-4 text-sm text-[var(--vn-text-default)] outline-none transition-all focus:border-[var(--vn-color-primary-600)] focus:ring-4 focus:ring-[rgba(37,99,235,0.12)]',
        className,
      )}
      {...props}
    >
      {children}
    </select>
  );
}

export function StudentTextarea({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cx(
        'min-h-[120px] w-full rounded-2xl border border-[rgba(148,163,184,0.18)] bg-white px-4 py-3 text-sm text-[var(--vn-text-default)] outline-none transition-all placeholder:text-[rgba(100,116,139,0.72)] focus:border-[var(--vn-color-primary-600)] focus:ring-4 focus:ring-[rgba(37,99,235,0.12)]',
        className,
      )}
      {...props}
    />
  );
}

export function StudentTabs<T extends string>({
  tabs,
  value,
  onChange,
}: {
  tabs: Array<{ value: T; label: string; count?: string }>;
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2 rounded-2xl bg-[var(--vn-surface-muted)] p-2">
      {tabs.map((tab) => {
        const active = tab.value === value;
        return (
          <button
            key={tab.value}
            type="button"
            onClick={() => onChange(tab.value)}
            className={cx(
              'inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-semibold transition-all',
              active
                ? 'bg-white text-[var(--vn-color-primary-700)] shadow-[0_10px_24px_rgba(15,23,42,0.08)]'
                : 'text-[var(--vn-text-muted)] hover:text-[var(--vn-text-default)]',
            )}
          >
            <span>{tab.label}</span>
            {tab.count ? <span className="rounded-full bg-[var(--vn-surface-muted)] px-2 py-0.5 text-xs">{tab.count}</span> : null}
          </button>
        );
      })}
    </div>
  );
}

export function StudentModal({
  open,
  title,
  description,
  children,
  onClose,
}: {
  open: boolean;
  title: string;
  description?: string;
  children: ReactNode;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(15,23,42,0.38)] px-4 py-8 backdrop-blur-sm">
      <div className="w-full max-w-2xl overflow-hidden rounded-[28px] border border-[rgba(148,163,184,0.18)] bg-white shadow-[var(--vn-shadow-overlay)]">
        <div className="flex items-start justify-between gap-4 border-b border-[rgba(226,232,240,0.9)] px-6 py-5">
          <div>
            <h3 className="text-xl font-semibold tracking-[-0.02em] text-[var(--vn-text-strong)]">{title}</h3>
            {description ? <p className="mt-1 text-sm text-[var(--vn-text-muted)]">{description}</p> : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-2xl p-2 text-[var(--vn-text-muted)] transition-colors hover:bg-[var(--vn-surface-muted)] hover:text-[var(--vn-text-default)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

export function StudentEmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <StudentCard className="p-10 text-center">
      <div className="mx-auto flex max-w-md flex-col items-center">
        <div className="rounded-full bg-[rgba(37,99,235,0.08)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--vn-color-primary-700)]">
          Ready when you are
        </div>
        <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-[var(--vn-text-strong)]">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-[var(--vn-text-muted)]">{description}</p>
        {action ? <div className="mt-5">{action}</div> : null}
      </div>
    </StudentCard>
  );
}

export function StudentSkeletonBlock({ className }: { className?: string }) {
  return <div className={cx('animate-pulse rounded-2xl bg-[var(--vn-surface-muted)]', className)} />;
}

export function StudentStepRail({
  steps,
  currentStep,
  onStepChange,
}: {
  steps: Array<{ id: string; label: string; description: string }>;
  currentStep: number;
  onStepChange?: (index: number) => void;
}) {
  return (
    <div className="grid gap-3">
      {steps.map((step, index) => {
        const isCurrent = index === currentStep;
        const isComplete = index < currentStep;
        return (
          <button
            key={step.id}
            type="button"
            onClick={() => onStepChange?.(index)}
            className={cx(
              'flex items-start gap-4 rounded-3xl border p-4 text-left transition-all',
              isCurrent
                ? 'border-[rgba(37,99,235,0.2)] bg-[rgba(37,99,235,0.06)] shadow-[0_12px_28px_rgba(37,99,235,0.12)]'
                : 'border-[rgba(148,163,184,0.14)] bg-white hover:border-[rgba(37,99,235,0.12)] hover:bg-[rgba(248,250,252,0.95)]',
            )}
          >
            <div
              className={cx(
                'mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-sm font-bold',
                isComplete
                  ? 'bg-[var(--vn-color-success-600)] text-white'
                  : isCurrent
                    ? 'bg-[var(--vn-color-primary-600)] text-white'
                    : 'bg-[var(--vn-surface-muted)] text-[var(--vn-text-muted)]',
              )}
            >
              {isComplete ? '✓' : index + 1}
            </div>
            <div>
              <div className="text-sm font-semibold text-[var(--vn-text-strong)]">{step.label}</div>
              <div className="mt-1 text-sm leading-5 text-[var(--vn-text-muted)]">{step.description}</div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
