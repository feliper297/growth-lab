import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { cycleFormSchema } from '../schemas/forms'
import { Card } from '../components/ui/Card'
import { Input, Textarea } from '../components/ui/Input'
import { Button } from '../components/ui/Button'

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
    <Card>
      <h2 className="text-xl font-bold">Iniciar ciclo de 30 dias</h2>
      <p className="mt-2 text-sm text-muted">Defina objetivo, demanda âncora e data. Sem isso, não há baseline comparável.</p>
      <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
        <Textarea
          label="Objetivo do ciclo"
          value={form.objective}
          onChange={(e) => setForm({ ...form, objective: e.target.value })}
          error={errors.objective}
          placeholder="Ex.: Entregar walking skeleton auditável do Growth Lab e demonstrar evolução em arquitetura."
        />
        <Textarea
          label="Demanda âncora (semana 1)"
          value={form.anchorDemand}
          onChange={(e) => setForm({ ...form, anchorDemand: e.target.value })}
          error={errors.anchorDemand}
          placeholder="Ex.: Fluxo mínimo ciclo → baseline → evidência → check-in → feedback."
        />
        <Input
          label="Data de início"
          type="date"
          value={form.startDate}
          onChange={(e) => setForm({ ...form, startDate: e.target.value })}
          error={errors.startDate}
        />
        <Button type="submit" variant="primary" loading={saving}>Criar ciclo</Button>
      </form>
    </Card>
  )
}
