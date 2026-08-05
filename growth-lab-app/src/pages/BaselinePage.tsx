import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp, emptyBaselineItems } from '../context/AppContext'
import { baselineFormSchema } from '../schemas/forms'
import { Card, Badge } from '../components/ui/Card'
import { Textarea } from '../components/ui/Input'
import { Button } from '../components/ui/Button'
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
    <Card>
      <Badge tone="amber">Baseline — não congelada</Badge>
      <h2 className="mt-3 text-xl font-bold">Avaliação inicial</h2>
      <p className="mt-2 text-sm text-muted">
        Atribua nota e justificativa por critério. Não há nota padrão — score 0 significa não preenchido.
      </p>

      <div className="mt-6 space-y-5">
        {items.map((item, index) => (
          <div key={item.dimension} className="rounded-xl border border-[var(--color-line)] p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <strong className="text-sm">{item.dimension}</strong>
              <label className="flex items-center gap-2 text-sm">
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
                <span className="w-6 font-bold">{item.score || '—'}</span>
              </label>
            </div>
            <Textarea
              label="Justificativa observável"
              value={item.justification}
              onChange={(e) => updateItem(index, { justification: e.target.value })}
              placeholder="Descreva comportamento ou evidência que sustenta esta nota."
            />
          </div>
        ))}
      </div>

      {errors && <p className="mt-4 text-sm text-red" role="alert">{errors}</p>}

      <div className="mt-6 flex flex-wrap gap-2">
        <Button
          variant="secondary"
          loading={saving}
          onClick={() => {
            if (items.some((i) => i.score > 0)) saveBaselineDraft(items)
          }}
        >
          Salvar rascunho
        </Button>
        <Button
          variant="primary"
          loading={saving}
          onClick={() => {
            if (!validate()) return
            confirmBaseline(items)
            navigate('/')
          }}
        >
          Confirmar baseline
        </Button>
      </div>
    </Card>
  )
}
