import type { ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'secondary' | 'soft' | 'ghost'

const variants: Record<Variant, string> = {
  primary: 'bg-[#16181d] text-white hover:bg-[#2a2d35]',
  secondary: 'border border-[var(--color-line)] bg-white hover:border-accent/40',
  soft: 'bg-accent-soft text-accent hover:bg-[#ddd6ff]',
  ghost: 'bg-transparent hover:bg-black/5',
}

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; loading?: boolean }

export function Button({ variant = 'secondary', loading, className = '', children, disabled, ...props }: Props) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? 'Salvando…' : children}
    </button>
  )
}
