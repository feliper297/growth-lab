import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { generateId, createCycleDates } from '../domain/cycle'
import type { AppData, Assessment, Cycle, UserRole } from '../domain/types'
import { DIMENSIONS } from '../domain/constants'
import { repository, StorageError } from '../repositories/localStorageRepository'

type Toast = { message: string; type: 'success' | 'error' }

type AppContextValue = {
  data: AppData
  saving: boolean
  toast: Toast | null
  storageError: string | null
  setRole: (role: UserRole) => void
  createCycle: (input: { objective: string; anchorDemand: string; startDate: string }) => void
  saveBaselineDraft: (items: Assessment['items']) => void
  confirmBaseline: (items: Assessment['items']) => void
  markStudied: (resourceId: string) => void
  addEvidence: (input: Omit<AppData['evidences'][0], 'id' | 'createdAt' | 'cycleId'>) => void
  saveCheckin: (input: Omit<AppData['checkins'][0], 'id' | 'createdAt' | 'cycleId' | 'status'>, asDraft?: boolean) => void
  addFeedback: (input: Omit<AppData['feedbacks'][0], 'id' | 'createdAt' | 'cycleId'>) => void
  exportData: () => void
  clearToast: () => void
  reload: () => void
}

const AppContext = createContext<AppContextValue | null>(null)

function persist(data: AppData, setData: (d: AppData) => void, setStorageError: (e: string | null) => void) {
  try {
    repository.save(data)
    setData(data)
    setStorageError(null)
  } catch (error) {
    setStorageError(error instanceof StorageError ? error.message : 'Erro ao persistir dados.')
    throw error
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(() => repository.load())
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState<Toast | null>(null)
  const [storageError, setStorageError] = useState<string | null>(null)

  const showToast = (message: string, type: Toast['type'] = 'success') => setToast({ message, type })

  const withSave = useCallback(async (updater: (prev: AppData) => AppData, successMsg: string) => {
    setSaving(true)
    try {
      const next = updater(data)
      persist(next, setData, setStorageError)
      showToast(successMsg)
    } catch {
      showToast('Não foi possível salvar. Tente novamente.', 'error')
    } finally {
      setSaving(false)
    }
  }, [data])

  const value = useMemo<AppContextValue>(() => ({
    data,
    saving,
    toast,
    storageError,
    clearToast: () => setToast(null),
    reload: () => setData(repository.load()),
    setRole: (role) => withSave((prev) => ({ ...prev, role }), `Modo ${role === 'evaluator' ? 'avaliador' : 'executor'} ativado.`),
    createCycle: (input) => {
      const dates = createCycleDates(input.startDate)
      const cycle: Cycle = {
        id: generateId(),
        ...dates,
        status: 'active',
        objective: input.objective,
        anchorDemand: input.anchorDemand,
        createdAt: new Date().toISOString(),
      }
      withSave((prev) => ({ ...prev, cycle, baseline: null }), 'Ciclo iniciado.')
    },
    saveBaselineDraft: (items) => {
      if (!data.cycle) return
      const baseline: Assessment = {
        id: data.baseline?.id ?? generateId(),
        cycleId: data.cycle.id,
        type: 'baseline',
        frozen: false,
        items,
        createdAt: data.baseline?.createdAt ?? new Date().toISOString(),
      }
      withSave((prev) => ({ ...prev, baseline }), 'Rascunho da baseline salvo.')
    },
    confirmBaseline: (items) => {
      if (!data.cycle) return
      const baseline: Assessment = {
        id: data.baseline?.id ?? generateId(),
        cycleId: data.cycle.id,
        type: 'baseline',
        frozen: true,
        items,
        createdAt: data.baseline?.createdAt ?? new Date().toISOString(),
      }
      withSave((prev) => ({ ...prev, baseline }), 'Baseline congelada.')
    },
    markStudied: (resourceId) => {
      if (data.studiedResourceIds.includes(resourceId)) return
      withSave(
        (prev) => ({ ...prev, studiedResourceIds: [...prev.studiedResourceIds, resourceId] }),
        'Estudo registrado. Agora aplique e registre evidência.',
      )
    },
    addEvidence: (input) => {
      if (!data.cycle) return
      withSave((prev) => ({
        ...prev,
        evidences: [{
          id: generateId(),
          cycleId: data.cycle!.id,
          createdAt: new Date().toISOString(),
          ...input,
        }, ...prev.evidences],
      }), 'Evidência registrada.')
    },
    saveCheckin: (input, asDraft = false) => {
      if (!data.cycle) return
      const existing = data.checkins.find((c) => c.week === input.week)
      const checkin = {
        id: existing?.id ?? generateId(),
        cycleId: data.cycle.id,
        createdAt: existing?.createdAt ?? new Date().toISOString(),
        status: asDraft ? 'draft' as const : 'completed' as const,
        ...input,
      }
      withSave((prev) => ({
        ...prev,
        checkins: existing
          ? prev.checkins.map((c) => (c.week === input.week ? checkin : c))
          : [checkin, ...prev.checkins],
      }), asDraft ? 'Rascunho do check-in salvo.' : 'Check-in enviado.')
    },
    addFeedback: (input) => {
      if (!data.cycle) return
      withSave((prev) => ({
        ...prev,
        feedbacks: [{
          id: generateId(),
          cycleId: data.cycle!.id,
          createdAt: new Date().toISOString(),
          ...input,
        }, ...prev.feedbacks],
      }), 'Feedback do avaliador registrado.')
    },
    exportData: () => {
      const blob = new Blob([repository.exportJson()], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `growth-lab-${new Date().toISOString().slice(0, 10)}.json`
      a.click()
      URL.revokeObjectURL(url)
      showToast('Backup exportado.')
    },
  }), [data, saving, toast, storageError, withSave])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}

export function emptyBaselineItems() {
  return DIMENSIONS.map((dimension) => ({ dimension, score: 0, justification: '' }))
}
