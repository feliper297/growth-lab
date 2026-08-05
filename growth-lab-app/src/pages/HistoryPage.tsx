import { Navigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { getNextStep } from '../domain/cycle'
import { Card, Badge, EmptyState } from '../components/ui/Card'

export function HistoryPage() {
  const { data } = useApp()
  if (getNextStep(data) !== 'dashboard') return <Navigate to="/" replace />

  if (!data.baseline?.frozen) {
    return <EmptyState title="Sem histórico ainda" description="Confirme a baseline para iniciar o histórico comparável." />
  }

  const baselineAvg = data.baseline.items.reduce((a, i) => a + i.score, 0) / data.baseline.items.length

  return (
    <div className="space-y-4">
      <Card>
        <h2 className="text-xl font-bold">Histórico do ciclo</h2>
        <p className="mt-2 text-sm text-muted">Comparação entre baseline congelada e registros da Semana 1.</p>
      </Card>

      <Card>
        <Badge tone="accent">Baseline · {new Date(data.baseline.createdAt).toLocaleDateString('pt-BR')}</Badge>
        <p className="mt-2 text-2xl font-black">Média {baselineAvg.toFixed(1)}</p>
        <ul className="mt-4 space-y-3">
          {data.baseline.items.map((item) => (
            <li key={item.dimension} className="rounded-xl bg-[#f0f2f5] p-3 text-sm">
              <strong>{item.dimension}</strong> — {item.score}/5
              <p className="mt-1 text-muted">{item.justification}</p>
            </li>
          ))}
        </ul>
      </Card>

      {data.evidences.length > 0 && (
        <Card>
          <h3 className="font-bold">Evidências ({data.evidences.length})</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {data.evidences.map((e) => (
              <li key={e.id}>• S{e.week}: {e.title}</li>
            ))}
          </ul>
        </Card>
      )}

      {data.checkins.filter((c) => c.status === 'completed').map((checkin) => (
        <Card key={checkin.id}>
          <Badge>Check-in semana {checkin.week}</Badge>
          <p className="mt-2 text-sm"><strong>Aprendeu:</strong> {checkin.learned}</p>
          <p className="mt-1 text-sm"><strong>Aplicou:</strong> {checkin.applied}</p>
          <p className="mt-1 text-sm"><strong>Bloqueios:</strong> {checkin.blockers}</p>
        </Card>
      ))}

      {data.feedbacks.map((feedback) => (
        <Card key={feedback.id}>
          <Badge tone="green">Feedback semana {feedback.week}</Badge>
          <p className="mt-2 text-xl font-bold">{feedback.score}/10</p>
          <p className="mt-2 text-sm">{feedback.comment}</p>
        </Card>
      ))}
    </div>
  )
}
