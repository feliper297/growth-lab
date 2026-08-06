import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { deriveNextAction, getNextStep } from '../domain/cycle'
import { OverviewHero } from '../components/overview/OverviewHero'

export function TodayPage() {
  const { data } = useApp()
  const step = getNextStep(data)
  const next = deriveNextAction(data)

  return (
    <>
      {step !== 'dashboard' && step !== 'start-cycle' && (
        <div className="gl-banner warn">
          <strong>Próximo passo:</strong> {next.title} —{' '}
          <Link to={next.route} className="underline">
            ir agora
          </Link>
        </div>
      )}

      {step === 'start-cycle' && (
        <div className="gl-banner info">
          <strong>Ciclo ainda não iniciado.</strong> Use “Começar trilha” no hero ou{' '}
          <Link to="/cycle/new" className="underline">
            criar ciclo
          </Link>{' '}
          para definir objetivo e demanda âncora.
        </div>
      )}

      <div className="gl-banner warn">
        <strong>Modo local (Semana 1):</strong> dados salvos neste navegador via localStorage. Exporte backup antes de
        limpar cache.
      </div>

      <OverviewHero />

      {data.cycle && step === 'dashboard' && (
        <section className="gl-section">
          <div className="gl-panel">
            <div className="gl-eyebrow">Próxima ação · ~{next.estimatedMinutes} min</div>
            <h2>{next.title}</h2>
            <p>{next.reason}</p>
            <div style={{ marginTop: 16 }}>
              <Link className="gl-button accent" to={next.route}>
                Executar agora
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  )
}
