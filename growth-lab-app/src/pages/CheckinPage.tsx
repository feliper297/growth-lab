import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { checkinFormSchema } from '../schemas/forms'
import { getNextStep, getCurrentWeek } from '../domain/cycle'
import { Card, Badge } from '../components/ui/Card'
import { Textarea } from '../components/ui/Input'
import { Button } from '../components/ui/Button'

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
    <Card>
      <Badge tone="accent">Semana {week}</Badge>
      <h2 className="mt-2 text-xl font-bold">Check-in semanal</h2>
      <p className="mt-2 text-sm text-muted">Responda em poucos minutos. Você pode salvar rascunho e retomar depois.</p>

      <form className="mt-6 grid gap-4" onSubmit={(e) => { e.preventDefault(); if (validate(false)) saveCheckin(form) }}>
        <Textarea label="O que aprendi?" value={form.learned} onChange={(e) => setForm({ ...form, learned: e.target.value })} />
        <Textarea label="Onde apliquei?" value={form.applied} onChange={(e) => setForm({ ...form, applied: e.target.value })} />
        <Textarea label="Qual evidência prova isso?" value={form.evidenceRef} onChange={(e) => setForm({ ...form, evidenceRef: e.target.value })} />
        <Textarea label="Qual bloqueio apareceu?" value={form.blockers} onChange={(e) => setForm({ ...form, blockers: e.target.value })} />
        <Textarea label="Próxima menor ação" value={form.nextAction} onChange={(e) => setForm({ ...form, nextAction: e.target.value })} />
        {errors && <p className="text-sm text-red" role="alert">{errors}</p>}
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="secondary" loading={saving} onClick={() => { if (validate(true)) saveCheckin(form, true) }}>
            Salvar rascunho
          </Button>
          <Button type="submit" variant="primary" loading={saving}>Enviar check-in</Button>
        </div>
      </form>

      {existing?.status === 'completed' && (
        <p className="mt-4 text-sm text-green" role="status">Check-in da semana {week} já enviado.</p>
      )}
    </Card>
  )
}
