import { NavLink } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { calculateProgress, getNextStep } from '../../domain/cycle'
import { STUDY_RESOURCES } from '../../domain/constants'

const navItems = [
  { to: '/', label: 'Visão geral', icon: '01', end: true },
  { to: '/study', label: 'Fundamentos', icon: 'W1' },
  { to: '/tutor', label: 'Produto e jornada', icon: 'W2' },
  { to: '/checkin', label: 'Sistemas e dados', icon: 'W3' },
  { to: '/history', label: 'IA e autonomia', icon: 'W4' },
  { to: '/evidence', label: 'Evidências', icon: 'EV' },
  { to: '/feedback', label: 'Avaliação final', icon: 'AV' },
]

type Props = {
  open: boolean
  onClose: () => void
}

export function Sidebar({ open, onClose }: Props) {
  const { data } = useApp()
  const progress = calculateProgress(data)
  const step = getNextStep(data)
  const studied = data.studiedResourceIds.length
  const totalResources = STUDY_RESOURCES.length
  const evidenceCount = data.evidences.length

  const statusLabel =
    step === 'start-cycle'
      ? 'Ciclo não iniciado'
      : step === 'baseline'
        ? 'Baseline pendente'
        : 'Ciclo iniciado'

  return (
    <aside className={`gl-sidebar${open ? ' open' : ''}`} aria-label="Navegação lateral">
      <div className="gl-brand">
        <div className="gl-brand-mark">G</div>
        <div>
          <strong>Growth Lab</strong>
          <span>Product Design · 30 dias</span>
        </div>
      </div>

      <div className="gl-cycle-card">
        <div className="gl-cycle-top">
          <div>
            <div className="gl-eyebrow">Progresso geral</div>
            <strong>{statusLabel}</strong>
          </div>
          <div
            className="gl-mini-ring"
            style={{ background: `conic-gradient(var(--accent) ${progress * 3.6}deg, var(--surface-soft) 0)` }}
          >
            <b>{progress}%</b>
          </div>
        </div>
        <div className="gl-progress-track">
          <div className="gl-progress-bar" style={{ width: `${progress}%` }} />
        </div>
        <div className="gl-cycle-meta">
          <span>{studied} de {totalResources} conteúdos</span>
          <span>{evidenceCount} evidências</span>
        </div>
      </div>

      <div className="gl-nav-title gl-eyebrow">Navegação</div>
      <nav className="gl-nav" onClick={onClose}>
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) => (isActive ? 'active' : undefined)}
          >
            <span className="gl-nav-icon">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="gl-nav-title gl-eyebrow">Regra do ciclo</div>
      <div className="gl-sidebar-note">
        Estudar → explicar → testar → aplicar → registrar evidência. Conteúdo sem aplicação não conclui a etapa.
      </div>
    </aside>
  )
}
