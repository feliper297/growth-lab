import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { evidenceFormSchema } from '../schemas/forms'
import { getNextStep, getCurrentWeek } from '../domain/cycle'
import { DIMENSIONS, type Dimension } from '../domain/constants'
import { Card, EmptyState, Badge } from '../components/ui/Card'
import { Input, Textarea, Select } from '../components/ui/Input'
import { Button } from '../components/ui/Button'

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
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xl font-bold">Evidências de aplicação</h2>
        <Button variant="primary" onClick={() => setShowForm(true)}>+ Nova evidência</Button>
      </div>

      {showForm && (
        <Card>
          <form className="grid gap-4" onSubmit={handleSubmit}>
            <Select label="Semana" value={form.week} onChange={(e) => setForm({ ...form, week: Number(e.target.value) })}>
              {[1, 2, 3, 4].map((w) => <option key={w} value={w}>Semana {w}</option>)}
            </Select>
            <Select label="Tipo" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              {['Documentação', 'Antes e depois', 'Fluxo', 'Diagrama', 'Teste', 'Outro'].map((t) => <option key={t}>{t}</option>)}
            </Select>
            <Select label="Critério relacionado" value={form.criterion} onChange={(e) => setForm({ ...form, criterion: e.target.value as Dimension })}>
              {DIMENSIONS.map((d) => <option key={d} value={d}>{d}</option>)}
            </Select>
            <Input label="Título" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} error={errors.title} />
            <Input label="Link (opcional)" value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} error={errors.url} />
            <Textarea label="O que foi aplicado e o que mudou?" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} error={errors.description} />
            <div className="flex gap-2">
              <Button type="submit" variant="primary" loading={saving}>Salvar evidência</Button>
              <Button type="button" variant="ghost" onClick={() => setShowForm(false)}>Cancelar</Button>
            </div>
          </form>
        </Card>
      )}

      {data.evidences.length === 0 ? (
        <EmptyState
          title="Nenhuma evidência registrada"
          description="Registre a primeira aplicação prática da trilha. Conteúdo sem evidência não comprova evolução."
        />
      ) : (
        data.evidences.map((evidence) => (
          <Card key={evidence.id}>
            <div className="flex flex-wrap gap-2">
              <Badge>Semana {evidence.week}</Badge>
              <Badge tone="neutral">{evidence.type}</Badge>
              {evidence.criterion && <Badge tone="accent">{evidence.criterion}</Badge>}
            </div>
            <h3 className="mt-2 font-bold">{evidence.title}</h3>
            <p className="mt-2 text-sm text-muted">{evidence.description}</p>
            {evidence.url && (
              <a href={evidence.url} className="mt-2 inline-block text-sm font-semibold text-accent underline" target="_blank" rel="noreferrer">
                Abrir artefato ↗
              </a>
            )}
          </Card>
        ))
      )}
    </div>
  )
}
