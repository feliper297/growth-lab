import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { getNextStep } from '../domain/cycle'

const QUESTIONS = [
  { id: 'problem', prompt: 'Qual problema o Growth Lab resolve e para quem?', hint: 'Evite descrever a solução antes do problema.' },
  { id: 'frontend', prompt: 'Por que você escolheu este front-end? Qual alternativa descartou?', hint: 'Compare pelo menos duas opções.' },
  { id: 'bff', prompt: 'O BFF é necessário neste recorte? Por quê?', hint: 'Se não existe, explique quando entraria.' },
  { id: 'persistence', prompt: 'O que será persistido e onde na Semana 1 vs Semana 2?', hint: 'Declare mock, local e real.' },
  { id: 'hosting', prompt: 'Onde o sistema será hospedado e o que roda no CI?', hint: 'Preview, deploy e rollback.' },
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
    <section className="gl-section">
      <div className="gl-section-header">
        <div>
          <div className="gl-eyebrow">Tutor socrático</div>
          <h2>Estudar com IA</h2>
          <p>Fluxo local de perguntas. Não conectado a LLM. Respostas em `growthlab.tutor`.</p>
        </div>
        <Link className="gl-button" to="/">
          ← Visão geral
        </Link>
      </div>

      <div className="gl-panel">
        <div className="gl-eyebrow">
          Pergunta {step + 1} de {QUESTIONS.length}
        </div>
        <h3 style={{ margin: '8px 0 4px', fontSize: 18 }}>{current.prompt}</h3>
        <p style={{ margin: '0 0 16px', color: 'var(--muted)', fontSize: 13 }}>{current.hint}</p>

        <div className="gl-field">
          <label htmlFor="tutor-answer">Sua resposta</label>
          <textarea
            id="tutor-answer"
            value={value}
            onChange={(e) => saveAnswer(e.target.value)}
            placeholder="Escreva com suas palavras antes de pedir recomendação à IA."
          />
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" className="gl-button" disabled={step === 0} onClick={() => setStep(step - 1)}>
            Anterior
          </button>
          {step < QUESTIONS.length - 1 ? (
            <button type="button" className="gl-button primary" disabled={value.trim().length < 10} onClick={() => setStep(step + 1)}>
              Próxima pergunta
            </button>
          ) : (
            <button type="button" className="gl-button primary" disabled={value.trim().length < 10} onClick={() => setStep(0)}>
              Revisar do início
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
