import { STORAGE_KEY } from '../domain/constants'
import type { AppData } from '../domain/types'

const emptyState = (): AppData => ({
  cycle: null,
  baseline: null,
  actions: [],
  evidences: [],
  checkins: [],
  feedbacks: [],
  studiedResourceIds: [],
  role: 'executor',
})

export class StorageError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'StorageError'
  }
}

export interface Repository {
  load(): AppData
  save(data: AppData): void
  exportJson(): string
}

export class LocalStorageRepository implements Repository {
  load(): AppData {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return emptyState()
      return { ...emptyState(), ...JSON.parse(raw) } as AppData
    } catch {
      throw new StorageError('Não foi possível ler os dados salvos neste navegador.')
    }
  }

  save(data: AppData): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch {
      throw new StorageError('Falha ao salvar. Verifique espaço ou modo privado do navegador.')
    }
  }

  exportJson(): string {
    return JSON.stringify(this.load(), null, 2)
  }
}

export const repository = new LocalStorageRepository()
