/**
 * Smoke test de domínio — node --experimental-strip-types
 */
import { deriveNextAction, getNextStep, calculateProgress, createCycleDates } from '../src/domain/cycle.ts'

const baseData = {
  cycle: null,
  baseline: null,
  actions: [],
  evidences: [],
  checkins: [],
  feedbacks: [],
  studiedResourceIds: [],
  role: 'executor' as const,
}

let passed = 0
let failed = 0

function assert(condition: boolean, message: string) {
  if (condition) {
    passed += 1
    console.log(`✓ ${message}`)
  } else {
    failed += 1
    console.error(`✗ ${message}`)
  }
}

assert(getNextStep(baseData) === 'start-cycle', 'sem ciclo → start-cycle')

const withCycle = {
  ...baseData,
  cycle: {
    id: '1',
    startDate: '2026-08-05',
    endDate: '2026-09-04',
    status: 'active' as const,
    objective: 'Obj',
    anchorDemand: 'Demand',
    createdAt: '2026-08-05',
  },
}
assert(getNextStep(withCycle) === 'baseline', 'com ciclo sem baseline → baseline')
assert(deriveNextAction(withCycle).route === '/baseline', 'próxima ação → baseline')

const dates = createCycleDates('2026-08-05')
assert(dates.endDate === '2026-09-04', 'ciclo de 30 dias')
assert(calculateProgress(baseData) === 0, 'progresso 0 sem baseline congelada')

console.log(`\n${passed} passou, ${failed} falhou`)
process.exit(failed > 0 ? 1 : 0)
