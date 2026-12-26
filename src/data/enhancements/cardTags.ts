import type { CardTag } from '../types'
import { CARD_TAGS_DLUT } from './cardTagsDlut'
import { CARD_TAGS_PKU } from './cardTagsPku'

/** 显式卡片级标签映射；不使用小节级标签批量下放。 */
export const CARD_TAGS: Record<string, CardTag[]> = {
  ...CARD_TAGS_DLUT,
  ...CARD_TAGS_PKU,
}

/** 公开仓库不包含未经人工核验的真题频次数据，因此始终不展示此类结论。 */
export const EXAM_HIGH_LABEL_ENABLED = false

export function getCardTags(cardId: string, explicit?: readonly CardTag[]): CardTag[] {
  const merged = new Set<CardTag>(explicit ?? [])
  for (const tag of CARD_TAGS[cardId] ?? []) {
    if (tag !== 'exam-high') merged.add(tag)
  }
  return [...merged]
}

export function visibleCardTags(tags: readonly CardTag[]): CardTag[] {
  return tags.filter((tag) => tag !== 'exam-high')
}

export function hasExamHighMapping(_cardId: string): boolean {
  return false
}
