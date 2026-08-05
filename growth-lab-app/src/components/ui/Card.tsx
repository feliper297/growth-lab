import type { ReactNode } from 'react'

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <article className={`rounded-2xl border border-[var(--color-line)] bg-white p-5 shadow-sm ${className}`}>{children}</article>
}

export function Badge({ children, tone = 'neutral' }: { children: ReactNode; tone?: 'neutral' | 'accent' | 'green' | 'amber' }) {
  const tones = {
    neutral: 'bg-[#f0f2f5] text-muted',
    accent: 'bg-accent-soft text-accent',
    green: 'bg-green/10 text-green',
    amber: 'bg-amber/10 text-amber',
  }
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${tones[tone]}`}>{children}</span>
}

export function EmptyState({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-[var(--color-line)] px-6 py-12 text-center">
      <strong className="text-lg">{title}</strong>
      <p className="max-w-md text-sm text-muted">{description}</p>
      {action}
    </div>
  )
}

export function HonestyBanner() {
  return (
    <div className="rounded-xl border border-amber/30 bg-amber/10 px-4 py-3 text-sm text-amber" role="status">
      <strong>Modo local (Semana 1):</strong> dados salvos apenas neste navegador via localStorage.
      Sem backend, BFF ou banco. Exporte backup antes de limpar cache.
    </div>
  )
}

export function Toast({ message, type, onClose }: { message: string; type: 'success' | 'error'; onClose: () => void }) {
  return (
    <div
      className={`fixed bottom-5 right-5 z-50 rounded-xl px-4 py-3 text-sm font-semibold shadow-lg ${type === 'success' ? 'bg-[#16181d] text-white' : 'bg-red text-white'}`}
      role="status"
      aria-live="polite"
    >
      {message}
      <button type="button" className="ml-3 underline" onClick={onClose}>Fechar</button>
    </div>
  )
}
