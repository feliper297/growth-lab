import { Navigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { getNextStep, deriveNextAction, calculateProgress, getCurrentWeek, getDaysRemaining } from '../domain/cycle'
import { Card, Badge } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Link } from 'react-router-dom'

export function TodayPage() {
  const { data } = useApp()
  const step = getNextStep(data)
  if (step === 'start-cycle') return <Navigate to="/cycle/new" replace />
  if (step === 'baseline') return <Navigate to="/baseline" replace />

  const next = deriveNextAction(data)
  const progress = calculateProgress(data)
  const week = getCurrentWeek(data.cycle!.startDate)

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card>
        <Badge tone="accent">Ciclo ativo</Badge>
        <h2 className="mt-3 text-xl font-bold">{data.cycle!.objective}</h2>
        <p className="mt-2 text-sm text-muted"><strong>Demanda âncora:</strong> {data.cycle!.anchorDemand}</p>
        <p className="mt-2 text-sm text-muted">
          {data.cycle!.startDate} → {data.cycle!.endDate} · {getDaysRemaining(data.cycle!.endDate)} dias restantes
        </p>
      </Card>

      <Card>
        <h3 className="font-bold">Progresso do fluxo mínimo</h3>
        <p className="mt-2 text-3xl font-black">{progress}%</p>
        <div className="mt-3 h-2 rounded-full bg-[#f0f2f5]">
          <div className="h-2 rounded-full bg-accent transition-all" style={{ width: `${progress}%` }} />
        </div>
        <ul className="mt-4 space-y-1 text-sm text-muted">
          <li>{data.studiedResourceIds.length > 0 ? '✓' : '○'} Estudo registrado</li>
          <li>{data.evidences.length > 0 ? '✓' : '○'} Evidência registrada</li>
          <li>{data.checkins.some((c) => c.status === 'completed') ? '✓' : '○'} Check-in enviado</li>
          <li>{data.feedbacks.length > 0 ? '✓' : '○'} Feedback do avaliador</li>
        </ul>
      </Card>

      <Card className="md:col-span-2">
        <h3 className="font-bold">Semana {week} — ação recomendada agora</h3>
        <p className="mt-2 text-muted">{next.reason}</p>
        <div className="mt-4">
          <Link to={next.route}>
            <Button variant="primary">{next.title}</Button>
          </Link>
        </div>
      </Card>
    </div>
  )
}
