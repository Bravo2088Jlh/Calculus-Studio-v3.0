import { COURSES } from '@/data/courses'
import { KIND_LABEL } from '@/data/types'
import { NAV_ITEMS } from '@/config/navigation'
import { UNIVERSITIES } from '@/data/universities'

export type SearchKind = 'page' | 'university' | 'section' | 'card' | 'example'
export type SearchScope = 'all' | 'dlut' | 'tongji' | 'pku'

export interface SearchEntry {
  key: string
  kind: SearchKind
  title: string
  subtitle: string
  to: string
  universityId?: string
  sectionId?: string
  titleLower: string
  haystack: string
}

const SHORT: Record<string, string> = Object.fromEntries(UNIVERSITIES.map((u) => [u.id, u.shortName]))

function plain(s: string): string {
  return s
    .replace(/\$([^$]+)\$/g, '$1')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/[{}\\$]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function buildIndex(): SearchEntry[] {
  const out: SearchEntry[] = []
  for (const n of NAV_ITEMS) {
    if (n.hidden) continue
    out.push({
      key: `page-${n.path}`,
      kind: 'page',
      title: n.label,
      subtitle: n.description,
      to: n.path,
      titleLower: n.label.toLowerCase(),
      haystack: `${n.label} ${n.description}`.toLowerCase(),
    })
  }
  for (const u of UNIVERSITIES) {
    out.push({
      key: `uni-${u.id}`,
      kind: 'university',
      title: u.name,
      subtitle: `${u.textbook} · ${u.city}`,
      to: `/universities/${u.id}`,
      universityId: u.id,
      titleLower: u.name.toLowerCase(),
      haystack: `${u.name} ${u.shortName} ${u.city} ${u.textbook} ${u.textbookEditor}`.toLowerCase(),
    })
  }
  for (const course of Object.values(COURSES)) {
    const uid = course.universityId
    const short = SHORT[uid] ?? uid
    for (const ch of course.chapters) {
      for (const s of ch.sections) {
        const base = `/universities/${uid}/learn/${s.id}`
        const secSub = `${short} · 第 ${ch.number} 章 ${ch.title}`
        out.push({
          key: `sec-${s.id}`,
          kind: 'section',
          title: `${s.number} ${s.title}`,
          subtitle: secSub,
          to: base,
          universityId: uid,
          sectionId: s.id,
          titleLower: `${s.number} ${s.title}`.toLowerCase(),
          haystack: `${s.number} ${s.title} ${s.intro}`.toLowerCase(),
        })
        for (const c of s.cards) {
          out.push({
            key: `card-${c.id}`,
            kind: 'card',
            title: c.title,
            subtitle: `${short} · ${s.number} ${s.title} · ${KIND_LABEL[c.kind]}`,
            to: `${base}?tab=cards&card=${c.id}`,
            universityId: uid,
            sectionId: s.id,
            titleLower: c.title.toLowerCase(),
            haystack: `${c.title} ${c.brief} ${c.body.join(' ')}`.toLowerCase(),
          })
        }
        for (const e of s.examples) {
          const snippet = plain(e.problem).slice(0, 34)
          out.push({
            key: `ex-${e.id}`,
            kind: 'example',
            title: `${e.label} · ${snippet}`,
            subtitle: `${short} · ${s.number} ${s.title}`,
            to: `${base}?tab=examples&ex=${e.id}`,
            universityId: uid,
            sectionId: s.id,
            titleLower: `${e.label} ${snippet}`.toLowerCase(),
            haystack: `${e.label} ${e.problem} ${e.solution.join(' ')} ${e.answer ?? ''}`.toLowerCase(),
          })
        }
      }
    }
  }
  return out
}

let index: SearchEntry[] | undefined

const KIND_ORDER: Record<SearchKind, number> = { section: 0, card: 1, example: 2, university: 3, page: 4 }

export const SCOPES: { key: SearchScope; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'dlut', label: '大工' },
  { key: 'tongji', label: '同济' },
  { key: 'pku', label: '北大' },
]

export function searchContent(
  query: string,
  scope: SearchScope,
  limit = 60,
  preferred?: string | null,
): SearchEntry[] {
  const q = query.trim().toLowerCase()
  const entries = index ??= buildIndex()
  if (!q) {
    return entries.filter((e) => e.kind === 'page' || e.kind === 'university')
  }
  const pool = entries.filter((e) => {
    if (scope === 'all') return true
    return e.universityId === scope
  })
  const scored: { score: number; entry: SearchEntry }[] = []
  for (const e of pool) {
    let score = 0
    if (e.titleLower.includes(q)) score += 100
    if (e.haystack.includes(q)) score += 10
    if (score > 0) scored.push({ score, entry: e })
  }
  const preferredRank = (entry: SearchEntry) => (preferred && entry.universityId === preferred ? 0 : 1)
  scored.sort(
    (a, b) =>
      b.score - a.score ||
      preferredRank(a.entry) - preferredRank(b.entry) ||
      KIND_ORDER[a.entry.kind] - KIND_ORDER[b.entry.kind],
  )
  return scored.slice(0, limit).map((x) => x.entry)
}
