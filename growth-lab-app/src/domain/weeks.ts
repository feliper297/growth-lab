export type WeekResource = {
  id: string
  title: string
  source: string
  type: string
  duration: string
  icon: string
  url: string
  topic: string
}

export type WeekTrail = {
  id: number
  title: string
  objective: string
  cover: 'week-1' | 'week-2' | 'week-3' | 'week-4'
  deliverables: string[]
  resources: WeekResource[]
}

export const WEEKS: WeekTrail[] = [
  {
    id: 1,
    title: 'Fundamentos e qualidade',
    objective: 'Dominar estrutura, consistência, atenção aos detalhes e organização no Figma.',
    cover: 'week-1',
    deliverables: [
      'Auditoria de uma tela real',
      'Antes e depois documentado',
      'Auto Layout e componentes corrigidos',
      'Justificativa da hierarquia visual',
    ],
    resources: [
      {
        id: 'w1-auto-layout',
        title: 'Guide to Auto Layout',
        source: 'Figma',
        type: 'Texto oficial',
        duration: '10–15 min',
        icon: '▦',
        url: 'https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout',
        topic: 'Auto Layout, responsividade de componentes e comportamento com conteúdos variáveis.',
      },
      {
        id: 'w1-components',
        title: 'Guide to Components',
        source: 'Figma',
        type: 'Texto oficial',
        duration: '10 min',
        icon: '◆',
        url: 'https://help.figma.com/hc/en-us/articles/360038662654-Guide-to-components-in-Figma',
        topic: 'Componentes, instâncias, reutilização e consistência em Design Systems.',
      },
      {
        id: 'w1-variants',
        title: 'Create and Use Variants',
        source: 'Figma',
        type: 'Texto oficial',
        duration: '10 min',
        icon: '◫',
        url: 'https://help.figma.com/hc/en-us/articles/360056440594-Create-and-use-variants',
        topic: 'Propriedades, variantes, estados e organização de conjuntos de componentes.',
      },
    ],
  },
  {
    id: 2,
    title: 'Produto, jornada e estados',
    objective: 'Compreender o problema e representar a experiência antes de começar pelas telas.',
    cover: 'week-2',
    deliverables: [
      'Problem framing da demanda',
      'Jornada e fluxo diferenciados',
      'Matriz de estados e casos de borda',
      'Decisões fundamentadas',
    ],
    resources: [
      {
        id: 'w2-problem-framing',
        title: 'Problem Framing',
        source: 'Atlassian Team Playbook',
        type: 'Método prático',
        duration: '10 min',
        icon: '◎',
        url: 'https://www.atlassian.com/team-playbook/plays/problem-framing',
        topic: 'Problem framing e diferenciação entre problema, evidência, hipótese, requisito e solução.',
      },
      {
        id: 'w2-journeys-flows',
        title: 'User Journeys vs. User Flows',
        source: 'Nielsen Norman Group',
        type: 'Artigo',
        duration: '4 min',
        icon: '↝',
        url: 'https://www.nngroup.com/articles/user-journeys-vs-user-flows/',
        topic: 'Diferença entre jornada do usuário, fluxo da funcionalidade e sequência de telas.',
      },
      {
        id: 'w2-empty-states',
        title: 'Designing Empty States',
        source: 'Nielsen Norman Group',
        type: 'Artigo',
        duration: '7 min',
        icon: '□',
        url: 'https://www.nngroup.com/articles/empty-state-interface-design/',
        topic: 'Estados vazios, primeiro uso, ausência de resultado, loading, erro e falta de permissão.',
      },
    ],
  },
  {
    id: 3,
    title: 'Sistemas, dados e arquitetura',
    objective: 'Entender como interface, backend, dados, APIs e falhas se conectam.',
    cover: 'week-3',
    deliverables: [
      'Diagrama simplificado do sistema',
      'Origem e destino dos dados',
      'Loading, sucesso, pendência e erro',
      'Dependências e permissões',
    ],
    resources: [
      {
        id: 'w3-client-server',
        title: 'Client–Server Overview',
        source: 'MDN',
        type: 'Texto técnico',
        duration: '15 min',
        icon: '⇄',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview',
        topic: 'Cliente, servidor, frontend, backend, banco de dados, requisição e resposta.',
      },
      {
        id: 'w3-api',
        title: 'Introduction to Web APIs',
        source: 'MDN',
        type: 'Texto técnico',
        duration: '15 min',
        icon: '⌁',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_APIs/Introduction',
        topic: 'APIs, integrações, dados enviados, dados recebidos e dependências externas.',
      },
      {
        id: 'w3-http',
        title: 'HTTP Response Status Codes',
        source: 'MDN',
        type: 'Referência',
        duration: '10 min',
        icon: '200',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status',
        topic: 'Respostas do sistema e tradução de situações técnicas em comportamentos compreensíveis da interface.',
      },
    ],
  },
  {
    id: 4,
    title: 'IA, autonomia e entrega',
    objective: 'Usar IA para aprender, criticar e acelerar, mantendo julgamento e responsabilidade humana.',
    cover: 'week-4',
    deliverables: [
      'Demanda conduzida de ponta a ponta',
      'Prompts e decisões documentados',
      'Protótipo e handoff',
      'Autoavaliação comparativa',
    ],
    resources: [
      {
        id: 'w4-study-mode',
        title: 'Using Study Mode in ChatGPT',
        source: 'OpenAI',
        type: 'Guia oficial',
        duration: '8 min',
        icon: '✦',
        url: 'https://help.openai.com/en/articles/11780217-using-study-mode-in-chatgpt',
        topic: 'Aprendizagem socrática, perguntas progressivas, testes e correção de entendimento com IA.',
      },
      {
        id: 'w4-prompt',
        title: 'Prompt Engineering Best Practices',
        source: 'OpenAI',
        type: 'Guia oficial',
        duration: '7 min',
        icon: '⌘',
        url: 'https://help.openai.com/en/articles/10032626-prompt-engineering-best-practices-for-chatgpt',
        topic: 'Construção de prompts com objetivo, contexto, restrições, formato de saída e critérios de qualidade.',
      },
      {
        id: 'w4-figma-ai',
        title: 'Use AI Tools in Figma Design',
        source: 'Figma',
        type: 'Guia oficial',
        duration: '10 min',
        icon: 'AI',
        url: 'https://help.figma.com/hc/en-us/articles/23870272542231-Use-AI-tools-in-Figma-Design',
        topic: 'IA aplicada à exploração, conteúdo, organização, prototipação e revisão crítica no Figma.',
      },
      {
        id: 'w4-dev-mode',
        title: 'Guide to Dev Mode',
        source: 'Figma',
        type: 'Bônus',
        duration: '10 min',
        icon: '</>',
        url: 'https://help.figma.com/hc/en-us/articles/15023124644247-Guide-to-Dev-Mode',
        topic: 'Handoff, inspeção, anotações, componentes, estados e comunicação com desenvolvimento.',
      },
    ],
  },
]

const COMPLETED_KEY = 'growthlab.completed'

export function getCompletedResourceIds(): string[] {
  try {
    return JSON.parse(localStorage.getItem(COMPLETED_KEY) ?? '[]') as string[]
  } catch {
    return []
  }
}

export function toggleCompletedResource(id: string): string[] {
  const current = getCompletedResourceIds()
  const next = current.includes(id) ? current.filter((x) => x !== id) : [...current, id]
  localStorage.setItem(COMPLETED_KEY, JSON.stringify(next))
  return next
}

export function weekProgress(week: WeekTrail, completed: string[]): number {
  const done = week.resources.filter((r) => completed.includes(r.id)).length
  return Math.round((done / week.resources.length) * 100)
}

export function getWeekById(id: number): WeekTrail | undefined {
  return WEEKS.find((w) => w.id === id)
}

export function totalTrailProgress(completed: string[]): number {
  const all = WEEKS.flatMap((w) => w.resources)
  if (all.length === 0) return 0
  return Math.round((completed.filter((id) => all.some((r) => r.id === id)).length / all.length) * 100)
}

export function getAllResourcesCount(): number {
  return WEEKS.reduce((sum, week) => sum + week.resources.length, 0)
}

/** Mesma fórmula do projeto-base: 70% conteúdos + 30% evidências (meta 8). */
export function getPrototypeOverallProgress(completed: string[], evidenceCount: number): number {
  const total = getAllResourcesCount()
  const done = completed.filter((id) => WEEKS.some((w) => w.resources.some((r) => r.id === id))).length
  const resourcePart = (done / total) * 70
  const evidencePart = Math.min(evidenceCount / 8, 1) * 30
  return Math.round(resourcePart + evidencePart)
}

export function getPrototypeCycleStatus(progress: number): string {
  if (progress >= 100) return 'Ciclo concluído'
  if (progress >= 50) return 'Em evolução'
  return 'Ciclo iniciado'
}

export function getPrototypeAverageScore(): number {
  try {
    const raw = localStorage.getItem('growthlab.scores')
    const scores = raw ? (JSON.parse(raw) as Record<string, number>) : {}
    const values = Object.values(scores).filter((v) => typeof v === 'number')
    if (values.length === 0) return 3.0
    return values.reduce((sum, v) => sum + v, 0) / values.length
  } catch {
    return 3.0
  }
}

export function countCompletedResources(completed: string[]): number {
  return completed.filter((id) => WEEKS.some((w) => w.resources.some((r) => r.id === id))).length
}
