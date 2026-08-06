import { useEffect, useState } from 'react'
import { useApp } from '../../context/AppContext'

type Props = {
  onMenuToggle: () => void
}

export function Topbar({ onMenuToggle }: Props) {
  const { data, setRole, exportData } = useApp()
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    (document.documentElement.getAttribute('data-theme') as 'light' | 'dark' | null) ?? 'light',
  )

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  return (
    <header className="gl-topbar">
      <div className="gl-topbar-title">
        <button type="button" className="gl-button icon gl-mobile-menu" onClick={onMenuToggle} aria-label="Abrir menu">
          ☰
        </button>
        <span className="gl-status-dot" />
        <b>Trilha de evolução ativa</b>
      </div>
      <div className="gl-toolbar">
        <button
          type="button"
          className="gl-button icon"
          aria-label="Alternar tema"
          onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        >
          ◐
        </button>
        <button type="button" className="gl-button soft gl-desktop-only" onClick={() => setRole(data.role === 'evaluator' ? 'executor' : 'evaluator')}>
          {data.role === 'evaluator' ? 'Modo avaliador' : 'Modo executor'}
        </button>
        <button type="button" className="gl-button gl-desktop-only" onClick={exportData}>
          ↓ Exportar
        </button>
        <button type="button" className="gl-button primary" onClick={() => window.print()}>
          Imprimir relatório
        </button>
      </div>
    </header>
  )
}
