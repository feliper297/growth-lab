import type { Dimension } from './constants'

export type UserRole = 'executor' | 'evaluator'

export type CycleStatus = 'draft' | 'active' | 'completed'

export type Cycle = {
  id: string
  startDate: string
  endDate: string
  status: CycleStatus
  objective: string
  anchorDemand: string
  createdAt: string
}

export type AssessmentItem = {
  dimension: Dimension
  score: number
  justification: string
}

export type Assessment = {
  id: string
  cycleId: string
  type: 'baseline' | 'checkup'
  frozen: boolean
  items: AssessmentItem[]
  createdAt: string
}

export type ActionStatus = 'pending' | 'done'

export type Action = {
  id: string
  cycleId: string
  title: string
  reason: string
  status: ActionStatus
  createdAt: string
}

export type Evidence = {
  id: string
  cycleId: string
  week: number
  type: string
  title: string
  url?: string
  description: string
  criterion?: string
  createdAt: string
}

export type CheckinStatus = 'draft' | 'completed'

export type Checkin = {
  id: string
  cycleId: string
  week: number
  learned: string
  applied: string
  evidenceRef: string
  blockers: string
  nextAction: string
  status: CheckinStatus
  createdAt: string
}

export type Feedback = {
  id: string
  cycleId: string
  week: number
  score: number
  comment: string
  nextAction: string
  createdAt: string
}

export type AppData = {
  cycle: Cycle | null
  baseline: Assessment | null
  actions: Action[]
  evidences: Evidence[]
  checkins: Checkin[]
  feedbacks: Feedback[]
  studiedResourceIds: string[]
  role: UserRole
}

export type NextStep =
  | 'start-cycle'
  | 'baseline'
  | 'dashboard'

export type DerivedNextAction = {
  title: string
  reason: string
  estimatedMinutes: number
  route: string
}
