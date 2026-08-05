import { describe, it, expect } from 'vitest'
import { deriveNextAction, getNextStep, calculateProgress, createCycleDates } from '../domain/cycle'
import type { AppData } from '../domain/types'

const baseData: AppData = {
  cycle: null,
  baseline: null,
  actions: [],
  evidences: [],
  checkins: [],
  feedbacks: [],
  studiedResourceIds: [],
  role: 'executor',
}

describe('getNextStep', () => {
  it('returns start-cycle when no cycle exists', () => {
    expect(getNextStep(baseData)).toBe('start-cycle')
  })

  it('returns baseline when cycle exists but baseline is not frozen', () => {
    const data: AppData = {
      ...baseData,
      cycle: {
        id: '1',
        startDate: '2026-08-05',
        endDate: '2026-09-04',
        status: 'active',
        objective: 'Test',
        anchorDemand: 'Test demand',
        createdAt: '2026-08-05',
      },
    }
    expect(getNextStep(data)).toBe('baseline')
  })
})

describe('deriveNextAction', () => {
  it('prioritizes baseline after cycle creation', () => {
    const data: AppData = {
      ...baseData,
      cycle: {
        id: '1',
        startDate: '2026-08-05',
        endDate: '2026-09-04',
        status: 'active',
        objective: 'Obj',
        anchorDemand: 'Demand',
        createdAt: '2026-08-05',
      },
    }
    expect(deriveNextAction(data).route).toBe('/baseline')
  })
})

describe('calculateProgress', () => {
  it('returns 0 without frozen baseline', () => {
    expect(calculateProgress(baseData)).toBe(0)
  })

  it('increases with evidence and check-in', () => {
    const data: AppData = {
      ...baseData,
      baseline: {
        id: 'b1',
        cycleId: '1',
        type: 'baseline',
        frozen: true,
        items: [],
        createdAt: '2026-08-05',
      },
      studiedResourceIds: ['arch-limits'],
      evidences: [{
        id: 'e1',
        cycleId: '1',
        week: 1,
        type: 'Doc',
        title: 'Test',
        description: 'Applied architecture decision',
        createdAt: '2026-08-05',
      }],
      checkins: [{
        id: 'c1',
        cycleId: '1',
        week: 1,
        learned: 'BFF tradeoffs',
        applied: 'Skipped BFF in S1',
        evidenceRef: 'DECISOES doc',
        blockers: 'None',
        nextAction: 'Build skeleton',
        status: 'completed',
        createdAt: '2026-08-05',
      }],
    }
    expect(calculateProgress(data)).toBe(75)
  })
})

describe('createCycleDates', () => {
  it('creates 30-day window', () => {
    const { startDate, endDate } = createCycleDates('2026-08-05')
    expect(startDate).toBe('2026-08-05')
    expect(endDate).toBe('2026-09-04')
  })
})
