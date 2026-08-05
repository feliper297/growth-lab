export const DIMENSIONS = [
  'Comunicação e bloqueios',
  'Qualidade de execução',
  'Raciocínio de produto',
  'Produtividade e previsibilidade',
  'Autonomia e iniciativa',
  'IA, documentação e visão técnica',
] as const

export type Dimension = (typeof DIMENSIONS)[number]

export const STUDY_RESOURCES = [
  {
    id: 'arch-limits',
    title: 'Limites de arquitetura',
    duration: '15 min',
    url: '../estudos/01-limites-de-arquitetura.md',
    topic: 'Fronteiras entre UI, domínio, persistência e agentes.',
  },
  {
    id: 'bff-contracts',
    title: 'BFF e contratos',
    duration: '15 min',
    url: '../estudos/02-bff-e-contratos.md',
    topic: 'Quando um BFF agrega valor e quando é complexidade desnecessária.',
  },
  {
    id: 'data-persistence',
    title: 'Dados e persistência',
    duration: '15 min',
    url: '../estudos/03-dados-e-persistencia.md',
    topic: 'O que persistir, histórico e migração local → banco.',
  },
] as const

export const STORAGE_KEY = 'growthlab.v1'
