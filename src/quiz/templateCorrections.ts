import { TEMPLATE_BY_ID } from './questionTemplates'
import { OPEN_TEMPLATE_BY_ID } from './openTemplates'
import type { QuizQuestion } from './types'

/** 仅收录经独立复核确认存在答案、选项或题设错误的历史模板版本。 */
const CORRECTION_NOTES: Record<string, string> = {
  'c112-recurrence-rational-v2': '原答案 2/3 有误，正确答案为 2（一般参数下为 a-1）。',
  'c112-mvt-cubic-v2': '原选项中没有正确项，正确答案为 ξ=1/√3。',
  'c112-piecewise-exponential-param-v2': '原题设在给定参数后仍要求反求参数，设问与题设矛盾；修正版改为在给定参数下判断连续与可导。',
  'c112-oblique-asymptote-v2': '原干扰项在部分参数下与正确项等价或重复，已更换干扰项。',
  'c112-higher-sine-v2': '原解析余项阶数写错（O(x⁶) 应为 O(x⁵)），答案未变。',
}

export interface TemplateCorrection {
  note: string
  newerVersion: number
}

/** 历史试卷中的模板版本若已有后继版本，返回修正说明；新组卷使用最新版本，不会触发。 */
export function templateCorrection(
  question: Pick<QuizQuestion, 'templateId' | 'templateVersion'>,
): TemplateCorrection | null {
  const id = (question as { templateId?: string }).templateId
  if (!id) return null
  const match = /^(.*)-v(\d+)$/.exec(id)
  if (!match) return null
  const newerVersion = Number(match[2]) + 1
  const newerId = `${match[1]}-v${newerVersion}`
  if (!TEMPLATE_BY_ID.has(newerId) && !OPEN_TEMPLATE_BY_ID.has(newerId)) return null
  return { note: CORRECTION_NOTES[id] ?? '', newerVersion }
}
