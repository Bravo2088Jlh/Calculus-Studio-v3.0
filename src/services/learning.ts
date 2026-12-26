import { useSyncExternalStore } from 'react'
import { storage } from './storage'
import type { CourseChapter, CourseSection } from '@/data/types'

export interface LearningState {
  studied: Record<string, number>
  recent: { sectionId: string; at: number }[]
}

const KEY = 'learning.dut'
const EMPTY_LEARNING: LearningState = { studied: {}, recent: [] }

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** 兼容只保存 studied 的旧档案；任一已保存字段损坏则整体隔离，避免半可信状态。 */
export function parseLearningState(value: unknown): LearningState | null {
  if (!isRecord(value)) return null
  const rawStudied = value.studied ?? {}
  const rawRecent = value.recent ?? []
  if (!isRecord(rawStudied) || !Array.isArray(rawRecent)) return null
  const studied: Record<string, number> = {}
  for (const [cardId, at] of Object.entries(rawStudied)) {
    if (!cardId || typeof at !== 'number' || !Number.isFinite(at) || at < 0) return null
    studied[cardId] = at
  }
  const recent: LearningState['recent'] = []
  const seen = new Set<string>()
  for (const item of rawRecent) {
    if (!isRecord(item) || typeof item.sectionId !== 'string' || !item.sectionId ||
      typeof item.at !== 'number' || !Number.isFinite(item.at) || item.at < 0 || seen.has(item.sectionId)) return null
    seen.add(item.sectionId)
    recent.push({ sectionId: item.sectionId, at: item.at })
  }
  return { studied, recent }
}

function readState(): LearningState {
  return storage.getValidated<LearningState>(KEY, {
    fallback: EMPTY_LEARNING,
    validate: parseLearningState,
    quarantine: 'corrupt',
  })
}

let state = readState()
const listeners = new Set<() => void>()

function notify() {
  listeners.forEach((listener) => listener())
}

function commit(next: LearningState) {
  state = next
  storage.set(KEY, state)
  notify()
}

export const learningStore = {
  subscribe(fn: () => void) {
    listeners.add(fn)
    return () => {
      listeners.delete(fn)
    }
  },
  get: () => state,
  /** 账号切换后重新读取当前命名空间，不把上一位用户的进度带入新账号。 */
  reload() {
    state = readState()
    notify()
  },
  /** 供备份恢复使用；只接受已经通过 schema 校验的完整状态。 */
  replace(next: LearningState) {
    const parsed = parseLearningState(next)
    if (!parsed) throw new Error('学习记录格式无效')
    commit(parsed)
  },
  toggleStudied(cardId: string) {
    const studied = { ...state.studied }
    if (studied[cardId]) delete studied[cardId]
    else studied[cardId] = Date.now()
    commit({ ...state, studied })
  },
  /** 批量标记 / 取消标记；已学卡片保留原时间戳，避免覆盖首次学习记录。 */
  setStudiedBulk(cardIds: string[], studied: boolean) {
    const next = { ...state.studied }
    const at = Date.now()
    for (const id of cardIds) {
      if (studied) next[id] = next[id] ?? at
      else delete next[id]
    }
    commit({ ...state, studied: next })
  },
  touchSection(sectionId: string) {
    const recent = [{ sectionId, at: Date.now() }, ...state.recent.filter((r) => r.sectionId !== sectionId)].slice(0, 8)
    commit({ ...state, recent })
  },
  reset() {
    commit({ studied: {}, recent: [] })
  },
}

export function useLearning(): LearningState {
  return useSyncExternalStore(learningStore.subscribe, learningStore.get)
}

export function timeAgo(ts: number): string {
  const diff = Date.now() - ts
  const min = Math.floor(diff / 60000)
  if (min < 1) return '刚刚'
  if (min < 60) return `${min} 分钟前`
  const hour = Math.floor(min / 60)
  if (hour < 24) return `${hour} 小时前`
  const day = Math.floor(hour / 24)
  if (day < 30) return `${day} 天前`
  return new Date(ts).toLocaleDateString('zh-CN')
}

export function sectionStats(section: CourseSection, studied: Record<string, number>) {
  const total = section.cards.length
  const done = section.cards.filter((c) => studied[c.id]).length
  const pct = total ? Math.round((done / total) * 100) : 0
  const status: 'new' | 'doing' | 'done' = done === 0 ? 'new' : done === total ? 'done' : 'doing'
  return { total, done, pct, status }
}

export function chapterStats(chapter: CourseChapter, studied: Record<string, number>) {
  const total = chapter.sections.reduce((n, s) => n + s.cards.length, 0)
  const done = chapter.sections.reduce((n, s) => n + s.cards.filter((c) => studied[c.id]).length, 0)
  const organized = chapter.sections.filter((s) => s.cards.length > 0)
  const sectionsDone = organized.filter((s) => sectionStats(s, studied).status === 'done').length
  return { total, done, pct: total ? Math.round((done / total) * 100) : 0, sectionsDone, sections: organized.length }
}