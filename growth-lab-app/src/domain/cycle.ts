import type { AppData, DerivedNextAction, NextStep } from './types'

export function getNextStep(data: AppData): NextStep {
  if (!data.cycle) return 'start-cycle'
  if (!data.baseline?.frozen) return 'baseline'
  return 'dashboard'
}

export function getCurrentWeek(startDate: string): number {
  const start = new Date(startDate)
  const now = new Date()
  const diffDays = Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
  return Math.min(Math.max(Math.floor(diffDays / 7) + 1, 1), 4)
}

export function getDaysRemaining(endDate: string): number {
  const end = new Date(endDate)
  const now = new Date()
  return Math.max(Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)), 0)
}

export function deriveNextAction(data: AppData): DerivedNextAction {
  if (!data.cycle) {
    return {
      title: 'Iniciar ciclo de 30 dias',
      reason: 'Defina objetivo, demanda âncora e datas antes de registrar evolução.',
      estimatedMinutes: 5,
      route: '/cycle/new',
    }
  }

  if (!data.baseline?.frozen) {
    return {
      title: 'Registrar baseline',
      reason: 'Congele sua avaliação inicial com justificativa por critério.',
      estimatedMinutes: 15,
      route: '/baseline',
    }
  }

  const week = getCurrentWeek(data.cycle.startDate)
  const hasEvidence = data.evidences.some((e) => e.week === week)
  const hasCheckin = data.checkins.some((c) => c.week === week && c.status === 'completed')
  const hasFeedback = data.feedbacks.some((f) => f.week === week)
  const hasStudy = data.studiedResourceIds.length > 0

  if (!hasStudy) {
    return {
      title: 'Estudar um conceito da semana',
      reason: 'Escolha um material curto, explique com suas palavras e prepare aplicação.',
      estimatedMinutes: 20,
      route: '/study',
    }
  }

  if (!hasEvidence) {
    return {
      title: 'Registrar evidência de aplicação',
      reason: 'Comprove onde aplicou o conceito na demanda âncora desta semana.',
      estimatedMinutes: 10,
      route: '/evidence',
    }
  }

  if (!hasCheckin) {
    return {
      title: 'Preencher check-in semanal',
      reason: 'Resuma aprendizado, aplicação, bloqueios e próxima menor ação.',
      estimatedMinutes: 8,
      route: '/checkin',
    }
  }

  if (!hasFeedback && data.role === 'evaluator') {
    return {
      title: 'Registrar feedback do avaliador',
      reason: 'Nota, comentário qualitativo e próxima ação para o executor.',
      estimatedMinutes: 5,
      route: '/feedback',
    }
  }

  if (!hasFeedback) {
    return {
      title: 'Aguardar feedback do avaliador',
      reason: 'Alterne para modo avaliador ou peça revisão do check-in enviado.',
      estimatedMinutes: 0,
      route: '/history',
    }
  }

  return {
    title: 'Revisar histórico e planejar próxima semana',
    reason: 'Compare baseline, evidências e feedback antes da próxima ação.',
    estimatedMinutes: 10,
    route: '/history',
  }
}

export function calculateProgress(data: AppData): number {
  if (!data.baseline?.frozen) return 0

  let score = 0
  if (data.studiedResourceIds.length > 0) score += 20
  if (data.evidences.length > 0) score += 30
  if (data.checkins.some((c) => c.status === 'completed')) score += 25
  if (data.feedbacks.length > 0) score += 25

  return Math.min(score, 100)
}

export function createCycleDates(startDate: string): { startDate: string; endDate: string } {
  const start = new Date(startDate)
  const end = new Date(start)
  end.setDate(end.getDate() + 30)
  return {
    startDate: start.toISOString().slice(0, 10),
    endDate: end.toISOString().slice(0, 10),
  }
}

export function generateId(): string {
  return crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`
}
