import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import {
  getWeekById,
  getCompletedResourceIds,
  toggleCompletedResource,
  weekProgress,
  type WeekTrail,
} from '../domain/weeks'

function WeekContent({ week }: { week: WeekTrail }) {
  const [completed, setCompleted] = useState(getCompletedResourceIds)
  const progress = weekProgress(week, completed)

  function toggle(id: string) {
    setCompleted(toggleCompletedResource(id))
  }

  return (
    <section className="gl-section" id={`week-${week.id}`}>
      <article className="gl-week-shell">
        <header className={`gl-week-cover ${week.cover}`}>
          <div className="gl-week-cover-content">
            <div className="gl-week-number">Semana {week.id}</div>
            <h2>{week.title}</h2>
            <p>{week.objective}</p>
          </div>
          <div
            className="gl-week-progress"
            style={{ background: `conic-gradient(#fff ${progress * 3.6}deg, rgba(255,255,255,.16) 0)` }}
          >
            <span>
              {progress}%<small>concluído</small>
            </span>
          </div>
        </header>

        <div className="gl-week-body">
          <div className="gl-week-grid">
            <div>
              <div className="gl-subheading">
                <h3>Conteúdos selecionados</h3>
                <span>{week.resources.length} itens · estudo curto</span>
              </div>
              <div className="gl-resource-list">
                {week.resources.map((resource) => {
                  const done = completed.includes(resource.id)
                  return (
                    <article key={resource.id} className={`gl-resource-card${done ? ' completed' : ''}`}>
                      <div className="gl-resource-icon">{resource.icon}</div>
                      <div className="gl-resource-info">
                        <h4>{resource.title}</h4>
                        <div className="gl-resource-meta">
                          <span>{resource.source}</span>
                          <span>•</span>
                          <span>{resource.duration}</span>
                          <span className="gl-tag">{resource.type}</span>
                        </div>
                        <p style={{ margin: '6px 0 0', fontSize: 11, color: 'var(--muted)' }}>{resource.topic}</p>
                      </div>
                      <div className="gl-resource-actions">
                        <a href={resource.url} className="gl-button small" target="_blank" rel="noreferrer">
                          Abrir ↗
                        </a>
                        <button
                          type="button"
                          className={`gl-check-button${done ? ' done' : ''}`}
                          aria-label={done ? 'Desmarcar conteúdo' : 'Marcar como lido'}
                          onClick={() => toggle(resource.id)}
                        >
                          {done ? '✓' : ''}
                        </button>
                      </div>
                    </article>
                  )
                })}
              </div>
            </div>

            <aside className="gl-side-stack">
              <div className="gl-info-card">
                <h4>Entrega da semana</h4>
                <ul className="gl-deliverable-list">
                  {week.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="gl-info-card">
                <h4>Como comprovar</h4>
                <p>
                  Explique o conceito sem copiar a IA, mostre aplicação na sprint e registre o antes/depois ou a decisão
                  tomada.
                </p>
              </div>
            </aside>
          </div>

          <div className="gl-week-footer">
            <div className="gl-action-panel">
              <div>
                <h4>Tutor guiado</h4>
                <p>Responda perguntas socráticas antes de aplicar na sprint.</p>
              </div>
              <Link className="gl-button soft" to="/tutor">
                Abrir tutor
              </Link>
            </div>
            <div className="gl-action-panel">
              <div>
                <h4>Aplicação prática</h4>
                <p>Registre Figma, fluxo, diagrama, protótipo ou documentação.</p>
              </div>
              <Link className="gl-button soft" to="/evidence">
                Adicionar evidência
              </Link>
            </div>
          </div>
        </div>
      </article>
    </section>
  )
}

export function WeekTrailPage() {
  const { weekId } = useParams()
  const id = Number(weekId)
  const week = getWeekById(id)

  if (!week) return <Navigate to="/week/1" replace />

  return <WeekContent week={week} />
}
