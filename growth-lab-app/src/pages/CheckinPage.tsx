import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { checkinFormSchema } from '../schemas/forms'
import { getNextStep, getCurrentWeek } from '../domain/cycle'

export function CheckinPage() {
  const { data, saveCheckin, saving } = useApp()
  const week = getCurrentWeek(data.cycle?.startDate ?? new Date().toISOString())
  const existing = data.checkins.find((c) => c.week === week)
  const [form, setForm] = useState({
    week,
    learned: existing?.learned ?? '',
    applied: existing?.applied ?? '',
    evidenceRef: existing?.evidenceRef ?? '',
    blockers: existing?.blockers ?? '',
    nextAction: existing?.nextAction ?? '',
  })
  const [errors, setErrors] = useState<string | null>(null)

  if (getNextStep(data) !== 'dashboard') return <Navigate to="/" replace />

  function validate(asDraft: boolean) {
    if (asDraft) return true
    const parsed = checkinFormSchema.safeParse(form)
    if (!parsed.success) {
      setErrors('Preencha todos os campos antes de enviar o check-in.')
      return false
    }
    setErrors(null)
    return true
  }

  return (
    <section className="gl-section">
      <div className="gl-section-header">
        <div>
          <div className="gl-eyebrow">Semana {week}</div>
          <h2>Check-in semanal</h2>
          <p>Responda em poucos minutos. Você pode salvar rascunho e retomar depois.</p>
        </div>
        <Link className="gl-button" to="/">
          ← Visão geral
        </Link>
      </div>

      <div className="gl-panel">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (validate(false)) saveCheckin(form)
          }}
        >
          {(
            [
              ['learned', 'O que aprendi?'],
              ['applied', 'Onde apliquei?'],
              ['evidenceRef', 'Qual evidência prova isso?'],
              ['blockers', 'Qual bloqueio apareceu?'],
              ['nextAction', 'Próxima menor ação'],
            ] as const
          ).map(([key, label]) => (
            <div className="gl-field" key={key}>
              <label htmlFor={key}>{label}</label>
              <textarea id={key} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
            </div>
          ))}
          {errors && (
            <p style={{ color: 'var(--red)', fontSize: 13 }} role="alert">
              {errors}
            </p>
          )}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
            <button
              type="button"
              className="gl-button"
              disabled={saving}
              onClick={() => {
                if (validate(true)) saveCheckin(form, true)
              }}
            >
              {saving ? 'Salvando…' : 'Salvar rascunho'}
            </button>
            <button type="submit" className="gl-button primary" disabled={saving}>
              Enviar check-in
            </button>
          </div>
        </form>

        {existing?.status === 'completed' && (
          <p style={{ marginTop: 16, color: 'var(--green)', fontSize: 13 }} role="status">
            Check-in da semana {week} já enviado.
          </p>
        )}
      </div>
    </section>
  )
}
