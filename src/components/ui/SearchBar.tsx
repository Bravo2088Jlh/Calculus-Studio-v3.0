import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { BookOpen, Compass, CornerDownLeft, GraduationCap, Layers, Library, Search, X } from 'lucide-react'
import { UNIVERSITIES } from '@/data/universities'
import { useApp } from '@/context/AppContext'
import type { SearchEntry, SearchKind, SearchScope } from '@/services/search'
import { SectionEmphasisBadge } from '@/components/ui/SectionEmphasisBadge'

const KIND_ICON: Record<SearchKind, typeof Search> = {
  page: Compass,
  university: GraduationCap,
  section: Library,
  card: Layers,
  example: BookOpen,
}
const KIND_LABEL: Record<SearchKind, string> = {
  page: '页面',
  university: '版本',
  section: '小节',
  card: '卡片',
  example: '例题',
}
const SHORT: Record<string, string> = Object.fromEntries(UNIVERSITIES.map((u) => [u.id, u.shortName]))
const SCOPE_KEY = 'calculus-studio.searchScope'

function readScope(): SearchScope {
  try {
    const v = localStorage.getItem(SCOPE_KEY)
    if (v === 'dlut' || v === 'tongji' || v === 'pku' || v === 'all') return v
  } catch {
    /* ignore */
  }
  return 'all'
}

export function SearchBar({ compact = false }: { compact?: boolean }) {
  const { prefs } = useApp()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [cursor, setCursor] = useState(0)
  const [scope, setScope] = useState<SearchScope>(readScope)
  const [engine, setEngine] = useState<typeof import('@/services/search')>()
  const [loadError, setLoadError] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (compact) return
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((v) => !v)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [compact])

  useEffect(() => {
    if (open) {
      setQuery('')
      setCursor(0)
      window.setTimeout(() => inputRef.current?.focus(), 30)
    }
  }, [open])

  useEffect(() => {
    if (!open || engine) return
    setLoadError(false)
    let active = true
    void import('@/services/search').then(module => {
      if (active) setEngine(module)
    }, () => {
      if (active) setLoadError(true)
    })
    return () => { active = false }
  }, [open, engine])
  const results = useMemo(
    () => open ? engine?.searchContent(query, scope, 60, prefs.defaultUniversity) ?? [] : [],
    [engine, open, query, scope, prefs.defaultUniversity],
  )
  const scopes = useMemo(() => {
    const list = engine?.SCOPES ?? []
    const preferred = prefs.defaultUniversity
    if (!preferred) return list
    return [list[0], ...list.slice(1).sort((a, b) => Number(b.key === preferred) - Number(a.key === preferred))]
  }, [engine, prefs.defaultUniversity])

  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-idx="${cursor}"]`)
    el?.scrollIntoView({ block: 'nearest' })
  }, [cursor, results])

  const pickScope = (s: SearchScope) => {
    setScope(s)
    setCursor(0)
    try {
      localStorage.setItem(SCOPE_KEY, s)
    } catch {
      /* ignore */
    }
    inputRef.current?.focus()
  }

  const go = (entry: SearchEntry) => {
    setOpen(false)
    navigate(entry.to)
  }

  const hasQuery = query.trim().length > 0

  return (
    <>
      {compact ? (
        <button
          onClick={() => setOpen(true)}
          className="cs-focus rounded-lg p-2 text-ink-soft transition-colors hover:bg-paper-sunken"
          aria-label="搜索"
        >
          <Search size={18} />
        </button>
      ) : (
        <button
          onClick={() => setOpen(true)}
          className="cs-focus group flex h-9 w-full max-w-[280px] items-center gap-2 rounded-lg border border-line bg-paper-raised px-3 text-[15px] text-ink-mute transition-colors hover:border-line-strong hover:text-ink-soft md:w-[260px]"
        >
          <Search size={15} className="shrink-0" />
          <span className="flex-1 truncate text-left">搜索章节、卡片、例题…</span>
          <kbd className="hidden rounded border border-line bg-paper-sunken px-1.5 font-mono text-[12px] leading-[18px] text-ink-mute sm:block">
            控制键 K
          </kbd>
        </button>
      )}

      {open && createPortal(
        <div className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[10vh]">
          <div className="absolute inset-0 animate-fade-in bg-brand-950/40 backdrop-blur-[2px]" onClick={() => setOpen(false)} aria-hidden />
          <div className="relative flex max-h-[76vh] w-full max-w-xl animate-scale-in flex-col overflow-hidden rounded-xl border border-line bg-paper-raised shadow-modal">
            <div className="flex items-center gap-2.5 border-b border-line px-4">
              <Search size={16} className="shrink-0 text-ink-mute" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setCursor(0)
                }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') {
                    e.preventDefault()
                    setCursor((c) => Math.max(0, Math.min(c + 1, results.length - 1)))
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault()
                    setCursor((c) => Math.max(c - 1, 0))
                  } else if (e.key === 'Enter' && results[cursor]) {
                    go(results[cursor])
                  } else if (e.key === 'Escape') {
                    setOpen(false)
                  }
                }}
                placeholder="搜索章节、知识卡片、课堂例题…"
                className="h-12 flex-1 bg-transparent text-[16px] text-ink outline-none placeholder:text-ink-faint"
              />
              <button onClick={() => setOpen(false)} className="cs-focus rounded p-1 text-ink-mute hover:text-ink" aria-label="关闭搜索">
                <X size={15} />
              </button>
            </div>

            <div className="flex items-center gap-2 border-b border-line bg-paper px-4 py-2.5">
              <span className="shrink-0 text-[13px] font-medium text-ink-mute">版本范围</span>
              <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="教材版本范围">
                {scopes.map((s) => (
                  <button
                    key={s.key}
                    role="radio"
                    aria-checked={scope === s.key}
                    onClick={() => pickScope(s.key)}
                    className={`cs-focus rounded-full border px-3 py-1 text-[13.5px] font-medium transition-colors ${
                      scope === s.key
                        ? 'border-accent bg-accent-solid text-white'
                        : 'border-line bg-paper-raised text-ink-soft hover:border-line-strong hover:text-ink'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div ref={listRef} className="min-h-0 flex-1 overflow-y-auto p-2">
              {!hasQuery && (
                <div className="px-3 pb-1 pt-2 text-[13px] text-ink-faint">
                  输入关键词搜索{scope === 'all' ? '三个版本' : SHORT[scope]}的章节、知识卡片与例题；下方为快捷入口。
                </div>
              )}
              {!engine ? (
                <p role="status" className="p-4 text-sm text-ink-mute">{loadError ? '搜索加载失败，请关闭搜索后重试。' : '正在加载搜索…'}</p>
              ) : results.length === 0 ? (
                <div className="px-3 py-10 text-center text-[15px] text-ink-mute">
                  未找到匹配「{query.trim()}」的内容
                  <div className="mt-1 text-[14px] text-ink-faint">试试其他关键词，或切换上方版本范围</div>
                </div>
              ) : (
                results.map((entry, i) => {
                  const Icon = KIND_ICON[entry.kind]
                  const isContent = entry.kind === 'section' || entry.kind === 'card' || entry.kind === 'example'
                  return (
                    <button
                      key={entry.key}
                      data-idx={i}
                      onClick={() => go(entry)}
                      onMouseEnter={() => setCursor(i)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                        i === cursor ? 'bg-accent-50' : ''
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md border ${
                          isContent
                            ? 'border-brand-100 bg-brand-50 text-brand-700'
                            : 'border-line bg-paper-sunken text-ink-soft'
                        }`}
                      >
                        <Icon size={15} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[15px] font-medium text-ink">{entry.title}</span>
                        <span className="block truncate text-[13.5px] text-ink-mute">{entry.subtitle}</span>
                      </span>
                      <span className="flex shrink-0 items-center gap-1.5">
                        {entry.sectionId && (
                          <SectionEmphasisBadge universityId={entry.universityId} sectionId={entry.sectionId} />
                        )}
                        {entry.universityId && (
                          <span className="rounded border border-line bg-paper-sunken px-1.5 font-mono text-[12px] leading-[18px] text-ink-mute">
                            {SHORT[entry.universityId]}
                          </span>
                        )}
                        <span className="hidden text-[12px] text-ink-faint sm:block">{KIND_LABEL[entry.kind]}</span>
                        {i === cursor && <CornerDownLeft size={14} className="text-accent" />}
                      </span>
                    </button>
                  )
                })
              )}
            </div>

            <div className="flex items-center gap-3 border-t border-line bg-paper px-4 py-2 text-[13px] text-ink-mute">
              <span>↑↓ 选择</span>
              <span>回车 打开</span>
              <span>退出键 关闭</span>
              <span className="ml-auto">
                {hasQuery ? `${results.length} 条结果` : '快捷入口'}{engine && ' · '+scopes.find((s) => s.key === scope)?.label}
              </span>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  )
}
