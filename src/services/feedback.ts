const API = '/functions/v1/app/api'

export type FeedbackCategory = 'content' | 'feature' | 'usage' | 'other'

export const FEEDBACK_CATEGORY_LABELS: Record<FeedbackCategory, string> = {
  content: '内容纠错',
  feature: '功能建议',
  usage: '使用问题',
  other: '其他',
}

export interface FeedbackEntry {
  id: string
  category: FeedbackCategory
  content: string
  pagePath: string
  status: 'open' | 'replied'
  reply: string | null
  repliedByName: string | null
  repliedAt: string | null
  createdAt: string
  user?: { id: string; username: string; displayName: string } | null
}

export interface AdminFeedbackPage {
  entries: FeedbackEntry[]
  total: number
  page: number
  pageSize: number
  counts: { all: number; open: number; replied: number }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API}${path}`, {
    credentials: 'same-origin',
    ...init,
    headers: { 'content-type': 'application/json', ...init?.headers },
  })
  const payload = await response.json().catch(() => null) as (T & { error?: string }) | null
  if (!response.ok) throw Object.assign(new Error(payload?.error ?? `http_${response.status}`), { status: response.status })
  if (payload == null) throw Object.assign(new Error('invalid_response'), { status: response.status })
  return payload as T
}

export const feedbackApi = {
  submit: (input: { category: FeedbackCategory; content: string; pagePath: string }) => request<FeedbackEntry>(
    '/feedback',
    { method: 'POST', body: JSON.stringify(input) },
  ),
  mine: () => request<FeedbackEntry[]>('/feedback/mine'),
  list: (filters: { status: 'all' | 'open' | 'replied'; page: number; pageSize: number }) => {
    const params = new URLSearchParams({
      status: filters.status,
      page: String(filters.page),
      pageSize: String(filters.pageSize),
    })
    return request<AdminFeedbackPage>(`/admin/feedback?${params}`)
  },
  reply: (id: string, reply: string) => request<FeedbackEntry>(
    `/admin/feedback/${id}/reply`,
    { method: 'POST', body: JSON.stringify({ reply }) },
  ),
}

export function formatDateTime(value: string | null | undefined) {
  if (!value) return '—'
  const time = new Date(value)
  return Number.isNaN(time.getTime()) ? '—' : time.toLocaleString('zh-CN', { hour12: false })
}
