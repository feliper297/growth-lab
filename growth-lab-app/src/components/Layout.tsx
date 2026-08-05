import { NavLink, Outlet } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { HonestyBanner, Toast } from './ui/Card'
import { Button } from './ui/Button'
import { deriveNextAction, getNextStep, calculateProgress, getCurrentWeek, getDaysRemaining } from '../domain/cycle'

const links = [
  { to: '/', label: 'Hoje' },
  { to: '/study', label: 'Estudo' },
  { to: '/tutor', label: 'Tutor' },
  { to: '/evidence', label: 'Evidência' },
  { to: '/checkin', label: 'Check-in' },
  { to: '/feedback', label: 'Feedback' },
  { to: '/history', label: 'Histórico' },
]

export function Layout() {
  const { data, toast, clearToast, setRole, exportData, storageError } = useApp()
  const step = getNextStep(data)
  const next = deriveNextAction(data)
  const progress = calculateProgress(data)

  return (
    <div className="min-h-screen">
      <header className="border-b border-[var(--color-line)] bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-muted">Growth Lab</p>
            <h1 className="text-lg font-bold">Sistema de evolução — 30 dias</h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="ghost" onClick={() => setRole(data.role === 'evaluator' ? 'executor' : 'evaluator')}>
              Modo: {data.role === 'evaluator' ? 'Avaliador' : 'Executor'}
            </Button>
            <Button variant="secondary" onClick={exportData}>Exportar backup</Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-4 px-4 py-6">
        <HonestyBanner />
        {storageError && (
          <div className="rounded-xl border border-red/30 bg-red/10 px-4 py-3 text-sm text-red" role="alert">
            {storageError}
          </div>
        )}

        {data.cycle && step === 'dashboard' && (
          <section className="rounded-2xl bg-gradient-to-br from-[#2a235d] to-[#6756ee] p-6 text-white">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-white/70">Próxima ação · ~{next.estimatedMinutes} min</p>
                <h2 className="mt-1 text-2xl font-bold">{next.title}</h2>
                <p className="mt-2 max-w-2xl text-sm text-white/75">{next.reason}</p>
              </div>
              <div className="text-right text-sm">
                <p>Semana {getCurrentWeek(data.cycle.startDate)}</p>
                <p>{getDaysRemaining(data.cycle.endDate)} dias restantes</p>
                <p className="font-bold">{progress}% do fluxo mínimo</p>
              </div>
            </div>
          </section>
        )}

        {step === 'dashboard' && (
          <nav className="flex flex-wrap gap-2" aria-label="Navegação principal">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-2 text-sm font-semibold ${isActive ? 'bg-accent-soft text-accent' : 'bg-white text-muted hover:text-[#16181d]'}`
                }
                end={link.to === '/'}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        )}

        <Outlet context={{ step, next }} />
      </main>

      {toast && <Toast message={toast.message} type={toast.type} onClose={clearToast} />}
    </div>
  )
}
