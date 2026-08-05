import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { feedbackFormSchema } from '../schemas/forms'
import { getNextStep, getCurrentWeek } from '../domain/cycle'
import { Card, Badge, EmptyState } from '../components/ui/Card'
import { Input, Textarea } from '../components/ui/Input'
import { Button } from '../components/ui/Button'

export function FeedbackPage() {
  const { data, addFeedback, saving } = useApp()
  const week = getCurrentWeek(data.cycle?.startDate ?? new Date().toISOString())
  const [form, setForm] = useState({ week, score: 7, comment: '', nextAction: '' })
  const [errors, setErrors] = useState<string | null>(null)

  if (getNextStep(data) !== 'dashboard') return <Navigate to="/" replace />

  if (data.role !== 'evaluator') {
    return (
      <EmptyState
        title="Modo executor ativo"
        description="Alterne para modo avaliador no topo da página para registrar nota, feedback e próxima ação."
      />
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
    <div className="space-y-4">
      <Card>
        <Badge tone="green">Modo avaliador</Badge>
        <h2 className="mt-2 text-xl font-bold">Feedback da semana {week}</h2>
        <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
          <Input
            label="Nota da semana (0–10)"
            type="number"
            min={1}
            max={10}
            value={form.score}
            onChange={(e) => setForm({ ...form, score: Number(e.target.value) })}
          />
          <Textarea label="Feedback qualitativo" value={form.comment} onChange={(e) => setForm({ ...form, comment: e.target.value })} />
          <Textarea label="Próxima ação para o executor" value={form.nextAction} onChange={(e) => setForm({ ...form, nextAction: e.target.value })} />
          {errors && <p className="text-sm text-red" role="alert">{errors}</p>}
          <Button type="submit" variant="primary" loading={saving}>Registrar feedback</Button>
        </form>
      </Card>

      {data.feedbacks.map((feedback) => (
        <Card key={feedback.id}>
          <Badge>Semana {feedback.week}</Badge>
          <p className="mt-2 text-2xl font-black">{feedback.score}/10</p>
          <p className="mt-2 text-sm">{feedback.comment}</p>
          <p className="mt-2 text-sm text-muted"><strong>Próxima ação:</strong> {feedback.nextAction}</p>
        </Card>
      ))}
    </div>
  )
}
