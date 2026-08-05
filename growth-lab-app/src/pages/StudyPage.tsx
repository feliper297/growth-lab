import { Navigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { STUDY_RESOURCES } from '../domain/constants'
import { getNextStep } from '../domain/cycle'
import { Card, Badge } from '../components/ui/Card'
import { Button } from '../components/ui/Button'

export function StudyPage() {
  const { data, markStudied } = useApp()
  if (getNextStep(data) !== 'dashboard') return <Navigate to="/" replace />

  return (
    <div className="space-y-4">
      <Card>
        <Badge tone="accent">Tutor guiado — mock honesto</Badge>
        <h2 className="mt-2 text-xl font-bold">Estudo com condução</h2>
        <p className="mt-2 text-sm text-muted">
          Escolha um material, explique o conceito com suas palavras e registre o estudo.
          Este fluxo <strong>não</strong> está conectado a um modelo de IA — Semana 1.
        </p>
      </Card>

      {STUDY_RESOURCES.map((resource) => {
        const done = data.studiedResourceIds.includes(resource.id)
        return (
          <Card key={resource.id}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-bold">{resource.title}</h3>
                <p className="mt-1 text-sm text-muted">{resource.topic}</p>
                <p className="mt-1 text-xs text-muted">{resource.duration}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <a href={resource.url} className="text-sm font-semibold text-accent underline" target="_blank" rel="noreferrer">
                  Abrir material ↗
                </a>
                <Button variant={done ? 'soft' : 'primary'} disabled={done} onClick={() => markStudied(resource.id)}>
                  {done ? 'Estudo registrado ✓' : 'Registrar estudo'}
                </Button>
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
