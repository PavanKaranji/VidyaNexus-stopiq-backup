import { Check } from 'lucide-react';

export interface Step {
  label: string;
  description?: string;
}

interface StepperProps {
  steps: Step[];
  currentStep: number;
  onStepClick?: (step: number) => void;
}

export default function Stepper({ steps, currentStep, onStepClick }: StepperProps) {
  return (
    <div className="w-full py-6">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;
          const isClickable = index < currentStep && onStepClick;

          return (
            <div key={index} className="flex flex-1 items-center">
              <div className="flex flex-col items-center flex-1">
                <button
                  onClick={() => isClickable && onStepClick(index)}
                  disabled={!isClickable}
                  className={`
                    w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm
                    transition-all duration-300
                    ${isCompleted ? 'bg-[var(--vn-color-success-500)] text-white' : ''}
                    ${isCurrent ? 'bg-[var(--vn-color-primary-700)] text-white ring-4 ring-[var(--vn-color-primary-50)]' : ''}
                    ${!isCompleted && !isCurrent ? 'bg-[var(--vn-surface-muted)] text-[var(--vn-text-subtle)] border border-[var(--vn-border-subtle)]' : ''}
                    ${isClickable ? 'cursor-pointer hover:scale-110' : 'cursor-default'}
                  `}
                >
                  {isCompleted ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </button>
                <div className="mt-2 text-center">
                  <p
                    className={`
                      text-sm font-medium
                      ${isCompleted || isCurrent ? 'text-[var(--vn-text-strong)]' : 'text-[var(--vn-text-subtle)]'}
                    `}
                  >
                    {step.label}
                  </p>
                  {step.description && (
                    <p className="text-xs text-[var(--vn-text-muted)] mt-1">{step.description}</p>
                  )}
                </div>
              </div>

              {index < steps.length - 1 && (
                <div
                  className={`
                    flex-1 h-[2px] mx-4 -mt-10 rounded-full
                    transition-all duration-300
                    ${isCompleted ? 'bg-[var(--vn-color-success-500)]' : 'bg-[var(--vn-border-subtle)]'}
                  `}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
