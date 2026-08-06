import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { feedbackFormSchema } from '../schemas/forms'
import { getNextStep, getCurrentWeek } from '../domain/cycle'

export function FeedbackPage() {
  const { data, addFeedback, saving } = useApp()
  const week = getCurrentWeek(data.cycle?.startDate ?? new Date().toISOString())
  const [form, setForm] = useState({ week, score: 7, comment: '', nextAction: '' })
  const [errors, setErrors] = useState<string | null>(null)

  if (getNextStep(data) !== 'dashboard') return <Navigate to="/" replace />

  if (data.role !== 'evaluator') {
    return (
      <section className="gl-section" id="assessment">
        <div className="gl-section-header">
          <div>
            <div className="gl-eyebrow">Avaliação contínua</div>
            <h2>Régua de evolução</h2>
            <p>Alterne para modo avaliador no topo para registrar nota, feedback e próxima ação.</p>
          </div>
          <Link className="gl-button" to="/">
            ← Visão geral
          </Link>
        </div>
        <div className="gl-panel" style={{ textAlign: 'center' }}>
          <strong>Modo executor ativo</strong>
          <p style={{ color: 'var(--muted)', fontSize: 13 }}>Use o botão “Modo executor” na barra superior para alternar.</p>
        </div>
      </section>
    )
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const parsed = feedbackFormSchema.safeParse(form)
    if (!parsed.success) {
      setErrors('Preencha nota (1–10), comentário e próxima ação.')
      return
    }
    addFeedback(parsed.data)
    setForm({ week, score: 7, comment: '', nextAction: '' })
    setErrors(null)
  }

  return (
    <section className="gl-section" id="assessment">
      <div className="gl-section-header">
        <div>
          <div className="gl-eyebrow">Avaliação contínua</div>
          <h2>Régua de evolução</h2>
          <p>Ajuste as dimensões com base em evidências observáveis. A nota não substitui o feedback qualitativo.</p>
        </div>
        <Link className="gl-button" to="/">
          ← Visão geral
        </Link>
      </div>

      <div className="gl-panel">
        <div className="gl-eyebrow">Modo avaliador · Semana {week}</div>
        <form onSubmit={handleSubmit}>
          <div className="gl-field">
            <label htmlFor="score">Nota da semana (1–10)</label>
            <input
              id="score"
              type="number"
              min={1}
              max={10}
              value={form.score}
              onChange={(e) => setForm({ ...form, score: Number(e.target.value) })}
            />
          </div>
          <div className="gl-field">
            <label htmlFor="comment">Feedback qualitativo</label>
            <textarea id="comment" value={form.comment} onChange={(e) => setForm({ ...form, comment: e.target.value })} />
          </div>
          <div className="gl-field">
            <label htmlFor="nextAction">Próxima ação para o executor</label>
            <textarea id="nextAction" value={form.nextAction} onChange={(e) => setForm({ ...form, nextAction: e.target.value })} />
          </div>
          {errors && (
            <p style={{ color: 'var(--red)', fontSize: 13 }} role="alert">
              {errors}
            </p>
          )}
          <button type="submit" className="gl-button accent" disabled={saving}>
            {saving ? 'Salvando…' : 'Registrar feedback'}
          </button>
        </form>
      </div>

      {data.feedbacks.map((feedback) => (
        <article key={feedback.id} className="gl-panel" style={{ marginTop: 14 }}>
          <span className="gl-tag" style={{ background: 'var(--green-soft)', color: 'var(--green)' }}>
            Semana {feedback.week}
          </span>
          <p style={{ fontSize: 28, fontWeight: 850, margin: '10px 0 6px' }}>{feedback.score}/10</p>
          <p style={{ fontSize: 13 }}>{feedback.comment}</p>
          <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 8 }}>
            <strong>Próxima ação:</strong> {feedback.nextAction}
          </p>
        </article>
      ))}
    </section>
  )
}
