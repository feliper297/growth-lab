import { NavLink } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import {
  countCompletedResources,
  getAllResourcesCount,
  getCompletedResourceIds,
  getPrototypeCycleStatus,
  getPrototypeOverallProgress,
} from '../../domain/weeks'

const navItems = [
  { to: '/', label: 'Visão geral', icon: '01', end: true },
  { to: '/week/1', label: 'Fundamentos', icon: 'W1' },
  { to: '/week/2', label: 'Produto e jornada', icon: 'W2' },
  { to: '/week/3', label: 'Sistemas e dados', icon: 'W3' },
  { to: '/week/4', label: 'IA e autonomia', icon: 'W4' },
  { to: '/evidence', label: 'Evidências', icon: 'EV' },
  { to: '/feedback', label: 'Avaliação final', icon: 'AV' },
]

type Props = {
  open: boolean
  onClose: () => void
}

export function Sidebar({ open, onClose }: Props) {
  const { data } = useApp()
  const completed = getCompletedResourceIds()
  const progress = getPrototypeOverallProgress(completed, data.evidences.length)
  const completedResources = countCompletedResources(completed)
  const totalResources = getAllResourcesCount()
  const statusLabel = getPrototypeCycleStatus(progress)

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
          <span>
            {completedResources} de {totalResources} conteúdos
          </span>
          <span>{data.evidences.length} evidências</span>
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
