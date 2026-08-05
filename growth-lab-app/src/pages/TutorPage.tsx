import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { getNextStep } from '../domain/cycle'
import { Card, Badge } from '../components/ui/Card'
import { Textarea } from '../components/ui/Input'
import { Button } from '../components/ui/Button'

const QUESTIONS = [
  {
    id: 'problem',
    prompt: 'Qual problema o Growth Lab resolve e para quem?',
    hint: 'Evite descrever a solução antes do problema.',
  },
  {
    id: 'frontend',
    prompt: 'Por que você escolheu este front-end? Qual alternativa descartou?',
    hint: 'Compare pelo menos duas opções.',
  },
  {
    id: 'bff',
    prompt: 'O BFF é necessário neste recorte? Por quê?',
    hint: 'Se não existe, explique quando entraria.',
  },
  {
    id: 'persistence',
    prompt: 'O que será persistido e onde na Semana 1 vs Semana 2?',
    hint: 'Declare mock, local e real.',
  },
  {
    id: 'hosting',
    prompt: 'Onde o sistema será hospedado e o que roda no CI?',
    hint: 'Preview, deploy e rollback.',
  },
]

export function TutorPage() {
  const { data } = useApp()
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>(() => {
    try {
      return JSON.parse(localStorage.getItem('growthlab.tutor') ?? '{}')
    } catch {
      return {}
    }
  })

  if (getNextStep(data) !== 'dashboard') return <Navigate to="/" replace />

  const current = QUESTIONS[step]
  const value = answers[current.id] ?? ''

  function saveAnswer(text: string) {
    const next = { ...answers, [current.id]: text }
    setAnswers(next)
    localStorage.setItem('growthlab.tutor', JSON.stringify(next))
  }

  return (
    <Card>
      <Badge tone="amber">Tutor guiado — mock honesto</Badge>
      <h2 className="mt-2 text-xl font-bold">Onboarding técnico</h2>
      <p className="mt-2 text-sm text-muted">
        Fluxo local de perguntas. Não conectado a LLM. Suas respostas ficam em `growthlab.tutor`.
      </p>

      <p className="mt-4 text-xs font-bold uppercase tracking-wider text-muted">
        Pergunta {step + 1} de {QUESTIONS.length}
      </p>
      <h3 className="mt-2 font-bold">{current.prompt}</h3>
      <p className="text-sm text-muted">{current.hint}</p>

      <Textarea
        label="Sua resposta"
        value={value}
        onChange={(e) => saveAnswer(e.target.value)}
        placeholder="Escreva com suas palavras antes de pedir recomendação à IA."
      />

      <div className="mt-4 flex gap-2">
        <Button variant="secondary" disabled={step === 0} onClick={() => setStep(step - 1)}>Anterior</Button>
        {step < QUESTIONS.length - 1 ? (
          <Button variant="primary" disabled={value.trim().length < 10} onClick={() => setStep(step + 1)}>
            Próxima pergunta
          </Button>
        ) : (
          <Button variant="primary" disabled={value.trim().length < 10} onClick={() => setStep(0)}>
            Revisar do início
          </Button>
        )}
      </div>
    </Card>
  )
}
