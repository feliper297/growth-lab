import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { evidenceFormSchema } from '../schemas/forms'
import { getNextStep, getCurrentWeek } from '../domain/cycle'
import { DIMENSIONS, type Dimension } from '../domain/constants'

export function EvidencePage() {
  const { data, addEvidence, saving } = useApp()
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({
    week: getCurrentWeek(data.cycle?.startDate ?? new Date().toISOString()),
    type: 'Documentação',
    title: '',
    url: '',
    description: '',
    criterion: DIMENSIONS[0] as Dimension,
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  if (getNextStep(data) !== 'dashboard') return <Navigate to="/" replace />

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const payload = { ...form, url: form.url || undefined }
    const parsed = evidenceFormSchema.safeParse(payload)
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {}
      parsed.error.issues.forEach((issue) => {
        if (issue.path[0]) fieldErrors[String(issue.path[0])] = issue.message
      })
      setErrors(fieldErrors)
      return
    }
    addEvidence(parsed.data)
    setForm({ ...form, title: '', url: '', description: '' })
    setShowForm(false)
    setErrors({})
  }

  return (
    <section className="gl-section" id="evidences">
      <div className="gl-section-header">
        <div>
          <div className="gl-eyebrow">Portfólio interno</div>
          <h2>Evidências de evolução</h2>
          <p>Registre links do Figma, Loom, documentos, diagramas, comparações e decisões aplicadas.</p>
        </div>
        <button type="button" className="gl-button accent" onClick={() => setShowForm(true)}>
          + Nova evidência
        </button>
      </div>

      {showForm && (
        <div className="gl-panel" style={{ marginBottom: 16 }}>
          <form onSubmit={handleSubmit}>
            <div className="gl-field">
              <label htmlFor="week">Semana</label>
              <select id="week" value={form.week} onChange={(e) => setForm({ ...form, week: Number(e.target.value) })}>
                {[1, 2, 3, 4].map((w) => (
                  <option key={w} value={w}>
                    Semana {w}
                  </option>
                ))}
              </select>
            </div>
            <div className="gl-field">
              <label htmlFor="type">Tipo</label>
              <select id="type" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                {['Documentação', 'Antes e depois', 'Fluxo', 'Diagrama', 'Teste', 'Outro'].map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <div className="gl-field">
              <label htmlFor="criterion">Critério relacionado</label>
              <select id="criterion" value={form.criterion} onChange={(e) => setForm({ ...form, criterion: e.target.value as Dimension })}>
                {DIMENSIONS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <div className="gl-field">
              <label htmlFor="title">Título</label>
              <input id="title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
              {errors.title && <span style={{ color: 'var(--red)', fontSize: 12 }}>{errors.title}</span>}
            </div>
            <div className="gl-field">
              <label htmlFor="url">Link (opcional)</label>
              <input id="url" value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} />
              {errors.url && <span style={{ color: 'var(--red)', fontSize: 12 }}>{errors.url}</span>}
            </div>
            <div className="gl-field">
              <label htmlFor="description">O que foi aplicado e o que mudou?</label>
              <textarea id="description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              {errors.description && <span style={{ color: 'var(--red)', fontSize: 12 }}>{errors.description}</span>}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="submit" className="gl-button primary" disabled={saving}>
                {saving ? 'Salvando…' : 'Salvar evidência'}
              </button>
              <button type="button" className="gl-button" onClick={() => setShowForm(false)}>
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      {data.evidences.length === 0 ? (
        <div className="gl-panel" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 24 }}>◇</div>
          <strong>Nenhuma evidência registrada</strong>
          <p style={{ color: 'var(--muted)', fontSize: 13 }}>Adicione a primeira aplicação da trilha.</p>
        </div>
      ) : (
        data.evidences.map((evidence) => (
          <article key={evidence.id} className="gl-panel" style={{ marginBottom: 14 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, fontSize: 11, color: 'var(--muted)' }}>
              <span className="gl-tag" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
                Semana {evidence.week}
              </span>
              <span>{evidence.type}</span>
              {evidence.criterion && <span>{evidence.criterion}</span>}
            </div>
            <h3 style={{ margin: '10px 0 6px', fontSize: 16 }}>{evidence.title}</h3>
            <p style={{ margin: 0, color: 'var(--muted)', fontSize: 13 }}>{evidence.description}</p>
            {evidence.url && (
              <a href={evidence.url} className="gl-button soft small" style={{ marginTop: 12 }} target="_blank" rel="noreferrer">
                Abrir artefato ↗
              </a>
            )}
          </article>
        ))
      )}
    </section>
  )
}
