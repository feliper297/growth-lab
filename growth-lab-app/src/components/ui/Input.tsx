import type { InputHTMLAttributes } from 'react'

type Props = InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string }

export function Input({ label, error, id, className = '', ...props }: Props) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, '-')
  return (
    <label htmlFor={inputId} className="grid gap-1.5 text-sm">
      <span className="font-semibold text-[#16181d]">{label}</span>
      <input
        id={inputId}
        className={`rounded-xl border bg-[#f0f2f5] px-3 py-2.5 outline-none focus:border-accent ${error ? 'border-red' : 'border-[var(--color-line)]'} ${className}`}
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...props}
      />
      {error && <span id={`${inputId}-error`} className="text-xs text-red" role="alert">{error}</span>}
    </label>
  )
}

export function Textarea({ label, error, id, className = '', ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; error?: string }) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, '-')
  return (
    <label htmlFor={inputId} className="grid gap-1.5 text-sm">
      <span className="font-semibold">{label}</span>
      <textarea
        id={inputId}
        className={`min-h-24 rounded-xl border bg-[#f0f2f5] px-3 py-2.5 outline-none focus:border-accent ${error ? 'border-red' : 'border-[var(--color-line)]'} ${className}`}
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...props}
      />
      {error && <span id={`${inputId}-error`} className="text-xs text-red" role="alert">{error}</span>}
    </label>
  )
}

export function Select({ label, error, id, children, className = '', ...props }: React.SelectHTMLAttributes<HTMLSelectElement> & { label: string; error?: string }) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, '-')
  return (
    <label htmlFor={inputId} className="grid gap-1.5 text-sm">
      <span className="font-semibold">{label}</span>
      <select
        id={inputId}
        className={`rounded-xl border bg-[#f0f2f5] px-3 py-2.5 outline-none focus:border-accent ${error ? 'border-red' : 'border-[var(--color-line)]'} ${className}`}
        {...props}
      >
        {children}
      </select>
      {error && <span className="text-xs text-red" role="alert">{error}</span>}
    </label>
  )
}
