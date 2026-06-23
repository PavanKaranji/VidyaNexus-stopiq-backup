import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../auth/AuthProvider';
import { getSchoolSetupProgress, type SetupProgressData } from '../services/dataconnect';
import { computeSetupProgress } from '../services/setupProgress';
import { SETUP_REFRESH_EVENT } from '../hooks/useSetupRefresh';
import { CheckCircle2, Lock, ArrowRight, Sparkles } from 'lucide-react';
import LoadingOverlay from '../components/LoadingOverlay';

export default function SetupDashboard() {
  const { user } = useAuthContext();
  const navigate = useNavigate();
  const [progressData, setProgressData] = useState<SetupProgressData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const refresh = async () => {
      if (!user?.branchId) {
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const data = await getSchoolSetupProgress(user.branchId);
        if (!cancelled) setProgressData(data);
      } catch (error) {
        if (!cancelled) console.error(error);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    refresh();
    window.addEventListener(SETUP_REFRESH_EVENT, refresh);
    window.addEventListener('focus', refresh);
    return () => {
      cancelled = true;
      window.removeEventListener(SETUP_REFRESH_EVENT, refresh);
      window.removeEventListener('focus', refresh);
    };
  }, [user?.branchId]);

  const steps = useMemo(() => computeSetupProgress(progressData, user?.role), [progressData, user?.role]);
  const completedCount = steps.filter((step) => step.completed).length;
  const nextStep = steps.find((step) => !step.completed);
  const percent = Math.round((completedCount / steps.length) * 100);

  return (
    <div className="animate-fade-in space-y-6">
      <LoadingOverlay visible={loading} message="Loading school setup…" hint="Checking setup progress and dependencies." />
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[var(--vn-text-strong)]">School Setup</h1>
        <p className="mt-1 text-sm text-[var(--vn-text-muted)]">
          Complete these steps in order before the ERP goes live for day-to-day operations.
        </p>
      </div>

      {/* Progress Banner */}
      <div
        className="rounded-2xl p-6 text-white relative overflow-hidden"
        style={{
          background: nextStep
            ? 'linear-gradient(135deg, #1E3A8A 0%, #3B5BDB 100%)'
            : 'linear-gradient(135deg, #16A34A 0%, #22C55E 100%)',
        }}
      >
        <div className="absolute -right-6 -top-6 w-32 h-32 rounded-full bg-white/5" />
        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              {nextStep ? (
                <Sparkles className="w-4 h-4 text-white/70" />
              ) : (
                <CheckCircle2 className="w-5 h-5" />
              )}
              <p className="text-lg font-bold">
                {nextStep ? 'Complete Setup to Go Live' : 'School setup is complete'}
              </p>
            </div>
            <p className="text-white/70 text-sm">
              {nextStep ? `Next step: ${nextStep.label}` : 'All core dependencies are configured.'}
            </p>
          </div>
          <button
            disabled={!nextStep || loading}
            onClick={() => nextStep && navigate(nextStep.path)}
            className={`
              inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all
              ${nextStep
                ? 'bg-white text-[var(--vn-color-primary-700)] hover:bg-white/90 shadow-lg'
                : 'bg-white/20 text-white cursor-default'
              }
            `}
          >
            {nextStep ? `Continue: ${nextStep.label}` : 'Ready'}
            {nextStep && <ArrowRight className="w-4 h-4" />}
          </button>
        </div>
        {/* Progress bar */}
        <div className="mt-5 h-2.5 rounded-full bg-white/15 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700 ease-out"
            style={{
              width: `${percent}%`,
              background: nextStep
                ? 'linear-gradient(90deg, #93B2F8, #FFFFFF)'
                : 'rgba(255,255,255,0.7)',
            }}
          />
        </div>
        <p className="mt-2 text-white/60 text-xs font-medium">{completedCount}/{steps.length} steps complete</p>
      </div>

      {/* Steps List */}
      <div className="space-y-3">
        {steps.map((step, index) => (
          <button
            key={step.id}
            disabled={!step.unlocked}
            onClick={() => step.unlocked && navigate(step.path)}
            className={`
              w-full bg-white rounded-2xl border p-5 text-left
              grid grid-cols-[auto_1fr_auto] items-center gap-4
              transition-all duration-200
              ${step.unlocked
                ? 'border-[var(--vn-border-subtle)] shadow-[var(--vn-shadow-card)] hover:shadow-[var(--vn-shadow-card-hover)] hover:-translate-y-0.5 cursor-pointer'
                : 'border-[var(--vn-border-subtle)] opacity-50 cursor-not-allowed'
              }
            `}
          >
            {/* Step number / check */}
            <span
              className={`
                w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold
                ${step.completed
                  ? 'bg-[var(--vn-color-success-50)] text-[var(--vn-color-success-500)]'
                  : step.unlocked
                    ? 'bg-[var(--vn-color-primary-50)] text-[var(--vn-color-primary-700)]'
                    : 'bg-[var(--vn-surface-muted)] text-[var(--vn-text-subtle)]'
                }
              `}
            >
              {step.completed ? (
                <CheckCircle2 className="w-5 h-5" />
              ) : step.unlocked ? (
                index + 1
              ) : (
                <Lock className="w-4 h-4" />
              )}
            </span>

            {/* Label */}
            <div>
              <span className="block text-sm font-semibold text-[var(--vn-text-strong)]">{step.label}</span>
              <span className="block mt-0.5 text-xs text-[var(--vn-text-muted)]">{step.help}</span>
            </div>

            {/* Status badge */}
            <span
              className={`
                text-xs font-semibold px-3 py-1 rounded-full
                ${step.completed
                  ? 'bg-[var(--vn-color-success-50)] text-[var(--vn-color-success-600)]'
                  : step.unlocked
                    ? 'bg-[var(--vn-color-primary-50)] text-[var(--vn-color-primary-700)]'
                    : 'bg-[var(--vn-surface-muted)] text-[var(--vn-text-subtle)]'
                }
              `}
            >
              {step.completed ? 'Done' : step.unlocked ? 'Open' : 'Locked'}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
