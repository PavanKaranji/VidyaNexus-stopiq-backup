import { ReactNode } from 'react';
import { AlertCircle } from 'lucide-react';

interface FormFieldProps {
  label: string;
  error?: string;
  required?: boolean;
  tooltip?: string;
  children: ReactNode;
}

export default function FormField({ label, error, required, tooltip, children }: FormFieldProps) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-[var(--vn-text-strong)] mb-1.5">
        {label}
        {required && <span className="text-[var(--vn-color-error-500)] ml-1">*</span>}
        {tooltip && (
          <span className="ml-2 text-[var(--vn-text-subtle)] text-xs cursor-help" title={tooltip}>
            ⓘ
          </span>
        )}
      </label>
      {children}
      {error && (
        <div className="mt-1.5 flex items-center gap-1.5 text-[var(--vn-color-error-500)] text-sm">
          <AlertCircle className="w-4 h-4" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export function Input({ error, className = '', ...props }: InputProps) {
  return (
    <input
      className={`
        w-full px-3.5 py-2.5 border rounded-[var(--vn-radius-md)]
        text-[var(--vn-text-strong)] bg-white
        placeholder:text-[var(--vn-text-subtle)]
        focus:outline-none focus:ring-2 focus:ring-[rgba(59,91,219,0.15)] focus:border-[var(--vn-color-primary-600)]
        transition-all duration-200
        ${error ? 'border-[var(--vn-color-error-500)]' : 'border-[var(--vn-border-subtle)]'}
        ${className}
      `}
      {...props}
    />
  );
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean;
  options: { value: string; label: string }[];
}

export function Select({ error, className = '', options, ...props }: SelectProps) {
  return (
    <select
      className={`
        w-full px-3.5 py-2.5 border rounded-[var(--vn-radius-md)]
        text-[var(--vn-text-strong)] bg-white
        focus:outline-none focus:ring-2 focus:ring-[rgba(59,91,219,0.15)] focus:border-[var(--vn-color-primary-600)]
        transition-all duration-200
        ${error ? 'border-[var(--vn-color-error-500)]' : 'border-[var(--vn-border-subtle)]'}
        ${className}
      `}
      {...props}
    >
      <option value="">Select...</option>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

export function Textarea({ error, className = '', ...props }: TextareaProps) {
  return (
    <textarea
      className={`
        w-full px-3.5 py-2.5 border rounded-[var(--vn-radius-md)]
        text-[var(--vn-text-strong)] bg-white
        placeholder:text-[var(--vn-text-subtle)]
        focus:outline-none focus:ring-2 focus:ring-[rgba(59,91,219,0.15)] focus:border-[var(--vn-color-primary-600)]
        transition-all duration-200
        ${error ? 'border-[var(--vn-color-error-500)]' : 'border-[var(--vn-border-subtle)]'}
        ${className}
      `}
      rows={4}
      {...props}
    />
  );
}
