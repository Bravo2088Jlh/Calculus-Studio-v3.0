import type { UniversityId } from '@/types'
import { formatPages } from '@/data/types'

/** 各教材版本资料出处的统一称谓。 */
const SOURCE_KIND: Record<UniversityId, string> = {
  dlut: '大工课件',
  tongji: '同济课件',
  pku: '讲义',
}

/** 是否展示具体文件名。北大版本统一只标「讲义」，不出现文件名与个人姓名。 */
const SHOW_DETAIL: Record<UniversityId, boolean> = {
  dlut: true,
  tongji: true,
  pku: false,
}

function stripExtension(source: string): string {
  return source.replace(/\.(pdf|pptx?|docx?)$/i, '')
}

/**
 * 生成知识卡片 / 例题的来源标注，例如「大工课件 · 1.2数列极限 · P1-3」「讲义 · 第 10 页」。
 */
export function formatSource(
  universityId: string | undefined,
  source?: string,
  pages?: string,
): string {
  const id = (universityId ?? 'dlut') as UniversityId
  const kind = SOURCE_KIND[id] ?? '课件'
  const detail = SHOW_DETAIL[id] && source ? stripExtension(source) : ''
  const head = detail ? `${kind} · ${detail}` : kind
  const pageText = pages ? formatPages(pages) : ''
  return pageText ? `${head} · ${pageText}` : head
}
