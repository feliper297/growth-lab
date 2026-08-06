import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { cycleFormSchema } from '../schemas/forms'

export function StartCyclePage() {
  const { createCycle, saving, data } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    objective: '',
    anchorDemand: '',
    startDate: new Date().toISOString().slice(0, 10),
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  if (data.cycle) {
    navigate('/baseline', { replace: true })
    return null
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const parsed = cycleFormSchema.safeParse(form)
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {}
      parsed.error.issues.forEach((issue) => {
        if (issue.path[0]) fieldErrors[String(issue.path[0])] = issue.message
      })
      setErrors(fieldErrors)
      return
    }
    setErrors({})
    createCycle(parsed.data)
    navigate('/baseline')
  }

  return (
    <section className="gl-section">
      <div className="gl-section-header">
        <div>
          <div className="gl-eyebrow">Onboarding</div>
          <h2>Iniciar ciclo de 30 dias</h2>
          <p>Defina objetivo, demanda âncora e data. Sem isso, não há baseline comparável.</p>
        </div>
        <Link className="gl-button" to="/">
          ← Visão geral
        </Link>
      </div>

      <div className="gl-panel">
        <form className="grid gap-2" onSubmit={handleSubmit}>
          <div className="gl-field">
            <label htmlFor="objective">Objetivo do ciclo</label>
            <textarea
              id="objective"
              value={form.objective}
              onChange={(e) => setForm({ ...form, objective: e.target.value })}
              placeholder="Ex.: Entregar walking skeleton auditável do Growth Lab e demonstrar evolução em arquitetura."
            />
            {errors.objective && <span style={{ color: 'var(--red)', fontSize: 12 }}>{errors.objective}</span>}
          </div>

          <div className="gl-field">
            <label htmlFor="anchorDemand">Demanda âncora (semana 1)</label>
            <textarea
              id="anchorDemand"
              value={form.anchorDemand}
              onChange={(e) => setForm({ ...form, anchorDemand: e.target.value })}
              placeholder="Ex.: Fluxo mínimo ciclo → baseline → evidência → check-in → feedback."
            />
            {errors.anchorDemand && <span style={{ color: 'var(--red)', fontSize: 12 }}>{errors.anchorDemand}</span>}
          </div>

          <div className="gl-field">
            <label htmlFor="startDate">Data de início</label>
            <input
              id="startDate"
              type="date"
              value={form.startDate}
              onChange={(e) => setForm({ ...form, startDate: e.target.value })}
            />
            {errors.startDate && <span style={{ color: 'var(--red)', fontSize: 12 }}>{errors.startDate}</span>}
          </div>

          <button type="submit" className="gl-button primary" disabled={saving} style={{ marginTop: 8 }}>
            {saving ? 'Salvando…' : 'Criar ciclo'}
          </button>
        </form>
      </div>
    </section>
  )
}
