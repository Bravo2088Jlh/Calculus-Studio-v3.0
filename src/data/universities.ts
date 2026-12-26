import type { University, UniversityId } from '@/types'

export const UNIVERSITIES: University[] = [
  {
    id: 'dlut',
    name: '大连理工大学版',
    shortName: '大工',
    city: '大连',
    textbook: '《高等数学》',
    textbookEditor: '大连理工大学数学科学学院 编',
    accent: 'rgb(var(--c-accent))',
    accentSoft: 'rgb(var(--c-accent-50))',
    accentSolid: 'rgb(var(--c-accent-solid))',
    description: '工科数学体系，强调计算训练与工程应用背景。',
  },
  {
    id: 'tongji',
    name: '同济大学版',
    shortName: '同济',
    city: '上海',
    textbook: '《高等数学》',
    textbookEditor: '同济大学数学系 编',
    accent: 'rgb(var(--c-tongji))',
    accentSoft: 'rgb(var(--c-tongji-soft))',
    accentSolid: 'rgb(var(--c-tongji-solid))',
    description: '全国使用范围最广的高等数学教材，结构严谨、例题丰富。',
  },
  {
    id: 'pku',
    name: '北京大学版',
    shortName: '北大',
    city: '北京',
    textbook: '《高等数学》（上册）',
    textbookEditor: '李忠、周建莹 编著（第三版）',
    accent: 'rgb(var(--c-pku))',
    accentSoft: 'rgb(var(--c-pku-soft))',
    accentSolid: 'rgb(var(--c-pku-solid))',
    description: '注重数学思想与理论深度，适合进阶与拔高训练。',
  },
]

export const UNIVERSITY_MAP: Record<UniversityId, University> = Object.fromEntries(
  UNIVERSITIES.map((u) => [u.id, u]),
) as Record<UniversityId, University>

export function getUniversity(id: string | undefined): University | undefined {
  if (!id) return undefined
  return UNIVERSITY_MAP[id as UniversityId]
}

/** 用户偏好的教材排在第一位；未设置偏好时保持默认顺序。 */
export function orderedUniversities(preferred: string | null | undefined): University[] {
  if (!preferred) return UNIVERSITIES
  const idx = UNIVERSITIES.findIndex((u) => u.id === preferred)
  if (idx <= 0) return UNIVERSITIES
  const list = [...UNIVERSITIES]
  const [chosen] = list.splice(idx, 1)
  return [chosen, ...list]
}