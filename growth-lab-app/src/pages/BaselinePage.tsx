import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp, emptyBaselineItems } from '../context/AppContext'
import { baselineFormSchema } from '../schemas/forms'
import type { AssessmentItem } from '../domain/types'

export function BaselinePage() {
  const { data, saveBaselineDraft, confirmBaseline, saving } = useApp()
  const navigate = useNavigate()
  const [items, setItems] = useState<AssessmentItem[]>(emptyBaselineItems())
  const [errors, setErrors] = useState<string | null>(null)

  useEffect(() => {
    if (data.baseline?.items.length) setItems(data.baseline.items)
  }, [data.baseline])

  if (!data.cycle) {
    navigate('/cycle/new', { replace: true })
    return null
  }

  if (data.baseline?.frozen) {
    navigate('/', { replace: true })
    return null
  }

  function updateItem(index: number, patch: Partial<AssessmentItem>) {
    setItems((prev) => prev.map((item, i) => (i === index ? { ...item, ...patch } : item)))
  }

  function validate() {
    const parsed = baselineFormSchema.safeParse({ items: items.map((i) => ({ ...i, score: i.score || 0 })) })
    if (!parsed.success) {
      setErrors('Preencha nota (1–5) e justificativa (mín. 20 caracteres) em todos os critérios.')
      return false
    }
    setErrors(null)
    return true
  }

  return (
    <section className="gl-section">
      <div className="gl-section-header">
        <div>
          <div className="gl-eyebrow">Baseline — não congelada</div>
          <h2>Avaliação inicial</h2>
          <p>Atribua nota e justificativa por critério. Não há nota padrão — score 0 significa não preenchido.</p>
        </div>
        <Link className="gl-button" to="/">
          ← Visão geral
        </Link>
      </div>

      <div className="gl-panel">
        <div className="space-y-5">
          {items.map((item, index) => (
            <div key={item.dimension} style={{ border: '1px solid var(--line)', borderRadius: 14, padding: 16 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, marginBottom: 10 }}>
                <strong style={{ fontSize: 13 }}>{item.dimension}</strong>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
                  Nota
                  <input
                    type="range"
                    min={1}
                    max={5}
                    step={1}
                    value={item.score || 1}
                    onChange={(e) => updateItem(index, { score: Number(e.target.value) })}
                    aria-label={`Nota para ${item.dimension}`}
                  />
                  <span style={{ width: 24, fontWeight: 700 }}>{item.score || '—'}</span>
                </label>
              </div>
              <div className="gl-field">
                <label htmlFor={`just-${index}`}>Justificativa observável</label>
                <textarea
                  id={`just-${index}`}
                  value={item.justification}
                  onChange={(e) => updateItem(index, { justification: e.target.value })}
                  placeholder="Descreva comportamento ou evidência que sustenta esta nota."
                />
              </div>
            </div>
          ))}
        </div>

        {errors && (
          <p style={{ color: 'var(--red)', fontSize: 13, marginTop: 16 }} role="alert">
            {errors}
          </p>
        )}

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 20 }}>
          <button
            type="button"
            className="gl-button"
            disabled={saving}
            onClick={() => {
              if (items.some((i) => i.score > 0)) saveBaselineDraft(items)
            }}
          >
            {saving ? 'Salvando…' : 'Salvar rascunho'}
          </button>
          <button
            type="button"
            className="gl-button primary"
            disabled={saving}
            onClick={() => {
              if (!validate()) return
              confirmBaseline(items)
              navigate('/')
            }}
          >
            Confirmar baseline
          </button>
        </div>
      </div>
    </section>
  )
}
