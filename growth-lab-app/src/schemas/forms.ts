import { z } from 'zod'
import { DIMENSIONS } from '../domain/constants'

export const cycleFormSchema = z.object({
  objective: z.string().min(10, 'Descreva o objetivo com pelo menos 10 caracteres.'),
  anchorDemand: z.string().min(10, 'Descreva a demanda âncora com pelo menos 10 caracteres.'),
  startDate: z.string().min(1, 'Informe a data de início.'),
})

export const baselineItemSchema = z.object({
  dimension: z.enum(DIMENSIONS),
  score: z.number().int().min(1).max(5),
  justification: z.string().min(20, 'Justifique com pelo menos 20 caracteres.'),
})

export const baselineFormSchema = z.object({
  items: z.array(baselineItemSchema).length(DIMENSIONS.length),
})

export const evidenceFormSchema = z.object({
  week: z.number().int().min(1).max(4),
  type: z.string().min(1),
  title: z.string().min(3),
  url: z.string().url().optional().or(z.literal('')),
  description: z.string().min(20),
  criterion: z.string().optional(),
})

export const checkinFormSchema = z.object({
  week: z.number().int().min(1).max(4),
  learned: z.string().min(10),
  applied: z.string().min(10),
  evidenceRef: z.string().min(3),
  blockers: z.string().min(3),
  nextAction: z.string().min(5),
})

export const feedbackFormSchema = z.object({
  week: z.number().int().min(1).max(4),
  score: z.number().int().min(1).max(10),
  comment: z.string().min(10),
  nextAction: z.string().min(5),
})

export type CycleForm = z.infer<typeof cycleFormSchema>
export type EvidenceForm = z.infer<typeof evidenceFormSchema>
export type CheckinForm = z.infer<typeof checkinFormSchema>
export type FeedbackForm = z.infer<typeof feedbackFormSchema>
