import { Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { calculateProgress, deriveNextAction, getNextStep } from '../../domain/cycle'
import { getCompletedResourceIds, totalTrailProgress } from '../../domain/weeks'

function DayGrid({ progress }: { progress: number }) {
  const doneDays = Math.round((progress / 100) * 30)
  const todayDay = Math.min(doneDays + 1, 28)

  return (
    <div className="gl-day-grid">
      {Array.from({ length: 28 }, (_, i) => {
        const day = i + 1
        const classes = ['gl-day']
        if (day <= doneDays) classes.push('done')
        if (day === todayDay) classes.push('today')
        return (
          <div key={day} className={classes.join(' ')}>
            {day}
          </div>
        )
      })}
    </div>
  )
}

export function OverviewHero() {
  const { data } = useApp()
  const step = getNextStep(data)
  const progress = Math.max(calculateProgress(data), totalTrailProgress(getCompletedResourceIds()))
  const next = deriveNextAction(data)

  const primaryHref = step === 'start-cycle' ? '/week/1' : step === 'baseline' ? '/baseline' : next.route
  const primaryLabel =
    step === 'start-cycle' ? 'Começar trilha' : step === 'baseline' ? 'Registrar baseline' : next.title

  return (
    <>
      <section className="gl-hero" id="overview">
        <div>
          <span className="gl-hero-label">◆ Desenvolvimento aplicado à sprint</span>
          <h1>Evolução visível, não apenas conteúdo assistido.</h1>
          <p>
            Uma trilha de 30 dias para desenvolver qualidade, raciocínio de produto, visão de sistemas, uso de IA,
            autonomia e previsibilidade — sempre com aplicação em demandas reais.
          </p>
          <div className="gl-hero-actions">
            <Link className="gl-button primary" to={primaryHref}>
              {step === 'start-cycle' ? 'Começar trilha' : primaryLabel}
            </Link>
            <Link className="gl-button ghost" to="/tutor">
              Abrir tutor de IA
            </Link>
          </div>
        </div>
        <div className="gl-hero-panel">
          <div className="gl-hero-panel-top">
            <div>
              <h3>Mapa do ciclo</h3>
              <small>30 dias · quatro checkpoints</small>
            </div>
            <span className="gl-tag" style={{ background: 'rgba(255,255,255,.10)', color: '#fff' }}>
              Hoje
            </span>
          </div>
          <DayGrid progress={progress} />
        </div>
      </section>

      <section className="gl-section">
        <div className="gl-stats-grid">
          <article className="gl-stat-card">
            <div className="gl-stat-icon">↗</div>
            <span className="value">{progress}%</span>
            <span className="label">Progresso de aprendizagem</span>
          </article>
          <article className="gl-stat-card">
            <div className="gl-stat-icon">✓</div>
            <span className="value">{data.studiedResourceIds.length}</span>
            <span className="label">Conteúdos concluídos</span>
          </article>
          <article className="gl-stat-card">
            <div className="gl-stat-icon">◇</div>
            <span className="value">{data.evidences.length}</span>
            <span className="label">Evidências registradas</span>
          </article>
          <article className="gl-stat-card">
            <div className="gl-stat-icon">★</div>
            <span className="value">
              {data.baseline?.frozen
                ? (
                    data.baseline.items.reduce((sum, item) => sum + item.score, 0) / data.baseline.items.length
                  ).toFixed(1)
                : '—'}
            </span>
            <span className="label">Média de avaliação</span>
          </article>
        </div>

        <div className="gl-principle-card">
          <div className="gl-principle-number">4×</div>
          <div>
            <h3>Uma demanda âncora por semana</h3>
            <p>
              As sprints mudam, mas a régua permanece: entendimento, comunicação, qualidade, produto, autonomia e
              aplicação. A demanda real vira o laboratório de aprendizagem.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
