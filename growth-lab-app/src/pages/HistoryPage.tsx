import { Link, Navigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { getNextStep } from '../domain/cycle'

export function HistoryPage() {
  const { data } = useApp()
  if (getNextStep(data) !== 'dashboard') return <Navigate to="/" replace />

  if (!data.baseline?.frozen) {
    return (
      <section className="gl-section">
        <div className="gl-panel" style={{ textAlign: 'center' }}>
          <strong>Sem histórico ainda</strong>
          <p style={{ color: 'var(--muted)', fontSize: 13 }}>Confirme a baseline para iniciar o histórico comparável.</p>
          <Link className="gl-button accent" to="/baseline" style={{ marginTop: 12 }}>
            Ir para baseline
          </Link>
        </div>
      </section>
    )
  }

  const baselineAvg = data.baseline.items.reduce((a, i) => a + i.score, 0) / data.baseline.items.length

  return (
    <section className="gl-section">
      <div className="gl-section-header">
        <div>
          <div className="gl-eyebrow">Histórico</div>
          <h2>Comparação do ciclo</h2>
          <p>Baseline congelada versus registros semanais.</p>
        </div>
        <Link className="gl-button" to="/">
          ← Visão geral
        </Link>
      </div>

      <div className="gl-panel">
        <div className="gl-eyebrow">Baseline · {new Date(data.baseline.createdAt).toLocaleDateString('pt-BR')}</div>
        <p style={{ fontSize: 28, fontWeight: 850, margin: '8px 0 16px' }}>Média {baselineAvg.toFixed(1)}</p>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 10 }}>
          {data.baseline.items.map((item) => (
            <li key={item.dimension} style={{ background: 'var(--surface-soft)', borderRadius: 12, padding: 12, fontSize: 13 }}>
              <strong>{item.dimension}</strong> — {item.score}/5
              <p style={{ margin: '6px 0 0', color: 'var(--muted)' }}>{item.justification}</p>
            </li>
          ))}
        </ul>
      </div>

      {data.evidences.length > 0 && (
        <div className="gl-panel" style={{ marginTop: 14 }}>
          <h3 style={{ margin: '0 0 10px', fontSize: 16 }}>Evidências ({data.evidences.length})</h3>
          <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13 }}>
            {data.evidences.map((e) => (
              <li key={e.id}>
                S{e.week}: {e.title}
              </li>
            ))}
          </ul>
        </div>
      )}

      {data.checkins
        .filter((c) => c.status === 'completed')
        .map((checkin) => (
          <article key={checkin.id} className="gl-panel" style={{ marginTop: 14 }}>
            <span className="gl-tag" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
              Check-in semana {checkin.week}
            </span>
            <p style={{ fontSize: 13, marginTop: 10 }}>
              <strong>Aprendeu:</strong> {checkin.learned}
            </p>
            <p style={{ fontSize: 13 }}>
              <strong>Aplicou:</strong> {checkin.applied}
            </p>
            <p style={{ fontSize: 13 }}>
              <strong>Bloqueios:</strong> {checkin.blockers}
            </p>
          </article>
        ))}

      {data.feedbacks.map((feedback) => (
        <article key={feedback.id} className="gl-panel" style={{ marginTop: 14 }}>
          <span className="gl-tag" style={{ background: 'var(--green-soft)', color: 'var(--green)' }}>
            Feedback semana {feedback.week}
          </span>
          <p style={{ fontSize: 24, fontWeight: 800, margin: '8px 0' }}>{feedback.score}/10</p>
          <p style={{ fontSize: 13 }}>{feedback.comment}</p>
        </article>
      ))}
    </section>
  )
}
