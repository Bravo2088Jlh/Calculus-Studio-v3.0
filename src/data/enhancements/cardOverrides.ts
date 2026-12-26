import type { CourseCard } from '../types'
import { CARD_OVERRIDES_DLUT } from './cardOverridesDlut'
import { CARD_OVERRIDES_PKU_1 } from './cardOverridesPku1'
import { CARD_OVERRIDES_PKU_2 } from './cardOverridesPku2'
import { CARD_OVERRIDES_PKU_3 } from './cardOverridesPku3'
import { CARD_OVERRIDES_PKU_4 } from './cardOverridesPku4'
import { CARD_OVERRIDES_PKU_5 } from './cardOverridesPku5'
import { CARD_OVERRIDES_C3_DLUT } from './cardOverridesC3Dlut'
import { CARD_OVERRIDES_C3_TONGJI } from './cardOverridesC3Tongji'
import { CARD_OVERRIDES_C3_PKU } from './cardOverridesC3Pku'

export type CardOverride = Partial<Pick<CourseCard, 'brief' | 'body' | 'formulas' | 'tips' | 'derivation' | 'editorNote' | 'figure' | 'tags'>>

/** 长卡片精简与折叠推导覆盖层；原数据与卡片 ID 保持不变。 */
export const CARD_OVERRIDES: Record<string, CardOverride> = {
  ...CARD_OVERRIDES_DLUT,
  ...CARD_OVERRIDES_PKU_1,
  ...CARD_OVERRIDES_PKU_2,
  ...CARD_OVERRIDES_PKU_3,
  ...CARD_OVERRIDES_PKU_4,
  ...CARD_OVERRIDES_PKU_5,
  ...CARD_OVERRIDES_C3_DLUT,
  ...CARD_OVERRIDES_C3_TONGJI,
  ...CARD_OVERRIDES_C3_PKU,
}
