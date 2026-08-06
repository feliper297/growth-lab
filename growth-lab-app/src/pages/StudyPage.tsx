import { Link, Navigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { STUDY_RESOURCES } from '../domain/constants'
import { getNextStep } from '../domain/cycle'

export function StudyPage() {
  const { data, markStudied } = useApp()
  const step = getNextStep(data)

  if (step === 'start-cycle') return <Navigate to="/cycle/new" replace />
  if (step === 'baseline') return <Navigate to="/baseline" replace />

  return (
    <section className="gl-section">
      <div className="gl-section-header">
        <div>
          <div className="gl-eyebrow">Semana 1 · Fundamentos</div>
          <h2>Estudo com condução</h2>
          <p>
            Escolha um material, explique o conceito com suas palavras e registre o estudo. Tutor guiado local — Semana 1
            (sem LLM conectado).
          </p>
        </div>
        <Link className="gl-button" to="/">
          ← Visão geral
        </Link>
      </div>

      <div className="gl-panel" style={{ marginBottom: 16 }}>
        <div className="gl-eyebrow">Tutor guiado — mock honesto</div>
        <p style={{ margin: '8px 0 0', color: 'var(--muted)', fontSize: 13 }}>
          Depois de estudar, use o <Link to="/tutor" className="underline">tutor</Link> para explicar o conceito antes de registrar evidência.
        </p>
      </div>

      {STUDY_RESOURCES.map((resource) => {
        const done = data.studiedResourceIds.includes(resource.id)
        return (
          <article key={resource.id} className="gl-panel" style={{ marginBottom: 14 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 }}>
              <div>
                <h3 style={{ margin: 0, fontSize: 16 }}>{resource.title}</h3>
                <p style={{ margin: '6px 0 0', color: 'var(--muted)', fontSize: 13 }}>{resource.topic}</p>
                <p style={{ margin: '4px 0 0', color: 'var(--muted)', fontSize: 11 }}>{resource.duration}</p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                <a href={resource.url} className="gl-button soft small" target="_blank" rel="noreferrer">
                  Abrir material ↗
                </a>
                <button type="button" className={`gl-button small ${done ? 'soft' : 'accent'}`} disabled={done} onClick={() => markStudied(resource.id)}>
                  {done ? 'Estudo registrado ✓' : 'Registrar estudo'}
                </button>
              </div>
            </div>
          </article>
        )
      })}
    </section>
  )
}
