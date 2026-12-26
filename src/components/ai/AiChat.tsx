import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertTriangle, Ban, Bot, Check, Copy, Loader2, LogIn, RotateCcw, Send, Square, User,
} from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import {
  REFERENCE_KIND_LABELS, activeMessages, aiStore, referenceLabel, useAi,
} from '@/services/ai'
import { TEACHING_MODE_LABELS, type ChatMessage } from '@/services/ai'
import { promptsFor, resolveShortPhrase } from '@/services/aiReference'
import { AiMarkdown, markdownToPlainText } from './AiMarkdown'
import { AiReferenceBar } from './AiReferenceBar'
import { AiByokForm } from './AiByokForm'
import { isStaticHosting } from '@/services/runtime'

const MODE_ORDER = ['explain', 'heuristic', 'solve', 'wrong-analysis', 'drill', 'review'] as const

function MessageActions({ message, last }: { message: ChatMessage; last: boolean }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(markdownToPlainText(message.content))
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }
  if (message.status === 'streaming') return null
  return (
    <div className="mt-1.5 flex items-center gap-1">
      <button
        type="button"
        onClick={() => void copy()}
        className="cs-focus inline-flex items-center gap-1 rounded px-1.5 py-1 text-[12.5px] text-ink-mute transition-colors hover:bg-paper-sunken hover:text-ink"
        aria-label="复制回答"
      >
        {copied ? <Check size={12} /> : <Copy size={12} />} {copied ? '已复制' : '复制'}
      </button>
      {message.role === 'assistant' && last && (
        <button
          type="button"
          onClick={() => void aiStore.regenerate()}
          className="cs-focus inline-flex items-center gap-1 rounded px-1.5 py-1 text-[12.5px] text-ink-mute transition-colors hover:bg-paper-sunken hover:text-ink"
          aria-label="重新生成回答"
        >
          <RotateCcw size={12} /> 重新生成
        </button>
      )}
      {message.status === 'stopped' && <span className="text-[12.5px] text-ink-faint">已停止生成</span>}
    </div>
  )
}

function Bubble({ message, last }: { message: ChatMessage; last: boolean }) {
  const isUser = message.role === 'user'
  return (
    <div className={`flex gap-2.5 ${isUser ? 'flex-row-reverse' : ''}`}>
      <div
        aria-hidden
        className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
          isUser ? 'bg-brand-solid text-white' : 'bg-accent-50 text-accent-solid'
        }`}
      >
        {isUser ? <User size={14} /> : <Bot size={14} />}
      </div>
      <div className={`min-w-0 ${isUser ? 'max-w-[85%]' : 'flex-1'}`}>
        <div
          className={`rounded-[10px] px-3 py-2 ${
            isUser
              ? 'bg-brand-solid text-white text-[15.5px] leading-relaxed whitespace-pre-wrap break-words'
              : 'border border-line bg-paper-sunken/60'
          }`}
        >
          {isUser ? message.content : message.content
            ? <AiMarkdown text={message.content} />
            : message.status === 'error' || message.status === 'done'
              ? <p className="flex items-start gap-1.5 text-[15px] leading-relaxed text-ink-mute"><AlertTriangle size={15} className="mt-0.5 shrink-0 text-danger" />本次回答未能生成。可点「重新生成」或稍后重试。</p>
              : message.status === 'stopped'
                ? <p className="text-[15px] leading-relaxed text-ink-mute">已停止生成</p>
                : <p className="flex items-center gap-1.5 text-[15px] text-ink-mute"><Loader2 size={14} className="animate-spin" />正在思考…</p>}
          {!isUser && message.status === 'streaming' && message.content && (
            <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-[3px] animate-pulse bg-accent-solid" aria-hidden />
          )}
        </div>
        {!isUser && message.error && (
          <p role="alert" className="mt-1.5 text-[13.5px] leading-relaxed text-danger">{message.error}</p>
        )}
        {!isUser && message.mode && !isUser && (
          <p className="mt-1 text-[12px] text-ink-faint">
            {TEACHING_MODE_LABELS[message.mode]}
            {message.ref ? ` · ${referenceLabel(message.ref)}` : ''}
          </p>
        )}
        <MessageActions message={message} last={last} />
      </div>
    </div>
  )
}

export function AiChat({ variant = 'panel' }: { variant?: 'panel' | 'page' }) {
  const snapshot = useAi()
  const messages = activeMessages(snapshot)
  const [draft, setDraft] = useState('')
  const scroller = useRef<HTMLDivElement>(null)
  const textarea = useRef<HTMLTextAreaElement>(null)
  const lastAssistant = useMemo(() => [...messages].reverse().find((m) => m.role === 'assistant')?.id, [messages])
  const prompts = snapshot.reference ? promptsFor(snapshot.reference.kind) : []
  const needsPersonalConsent = !!snapshot.reference?.userAnswer
  const usable = snapshot.hosted && snapshot.byok?.inferenceEnabled && snapshot.byok.connections.length > 0

  useEffect(() => {
    const el = scroller.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages, snapshot.panelOpen])

  const submit = useCallback(() => {
    const text = draft.trim()
    if (!text || snapshot.streaming) return
    setDraft('')
    void aiStore.send(resolveShortPhrase(text, snapshot.reference))
  }, [draft, snapshot.streaming, snapshot.reference])

  const applyPrompt = useCallback((prompt: (typeof prompts)[number]) => {
    if (prompt.mode) aiStore.setMode(prompt.mode)
    setDraft(prompt.prompt)
    textarea.current?.focus()
  }, [])

  if (snapshot.needsLogin) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
        <LogIn size={22} className="text-ink-mute" />
        <p className="text-[15px] leading-relaxed text-ink-soft">AI 导师使用你自己的模型服务与 API Key，需要先登录账号才能保存配置。</p>
        <Button to="/login" size="sm">登录账号</Button>
      </div>
    )
  }

  if (!snapshot.hosted) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
        <AlertTriangle size={22} className="text-warning" />
        <p className="text-[15px] leading-relaxed text-ink-soft">
          {isStaticHosting()
            ? 'GitHub Pages 静态版不连接云端 AI 服务，AI 导师请在完整网页版使用；学习、练习等功能不受影响。'
            : '本机桌面版不携带云端函数服务，AI 导师需在网页版使用；学习、练习等功能不受影响。'}
        </p>
      </div>
    )
  }

  if (!snapshot.byok && (snapshot.loading || !snapshot.probed)) {
    return (
      <div className="flex h-full items-center justify-center gap-2 px-6 text-[14.5px] text-ink-mute">
        <Loader2 size={15} className="animate-spin" /> 正在读取模型服务配置…
      </div>
    )
  }

  if (!usable && messages.length === 0) {
    return (
      <div className="flex h-full flex-col gap-3 overflow-y-auto p-4">
        <div className="rounded-[10px] border border-line bg-paper-sunken/60 px-3 py-2.5 text-[13.5px] leading-relaxed text-ink-mute">
          <Bot size={15} className="mr-1 inline-block -translate-y-[2px] text-accent-solid" />
          填入你自己的模型服务与 API Key 后即可开始。费用在你的服务商账号结算，本站不代付模型费用。
          {snapshot.loadError && <span className="mt-1 block text-danger">{snapshot.loadError}</span>}
        </div>
        <AiByokForm compact={variant === 'panel'} />
      </div>
    )
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="shrink-0 border-b border-line px-3 py-2 max-lg:[@media(max-height:700px)]:py-1.5">
        <div className="flex flex-wrap items-center gap-1 max-lg:[@media(max-height:700px)]:flex-nowrap max-lg:[@media(max-height:700px)]:overflow-x-auto max-lg:[@media(max-height:700px)]:pb-0.5" role="radiogroup" aria-label="教学模式">
          {MODE_ORDER.map((mode) => {
            const active = snapshot.mode === mode
            return (
              <button
                key={mode}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => aiStore.setMode(mode)}
                title={`当前模式：${TEACHING_MODE_LABELS[mode]}`}
                className={`cs-focus shrink-0 rounded-full border px-2.5 py-1 text-[12.5px] font-medium transition-colors ${
                  active ? 'border-accent/50 bg-accent-50 text-accent-solid' : 'border-line bg-paper-raised text-ink-mute hover:text-ink'
                }`}
              >
                {TEACHING_MODE_LABELS[mode]}
              </button>
            )
          })}
        </div>
        {snapshot.byok && (
          <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-ink-faint max-lg:[@media(max-height:560px)]:hidden">
            <span>{snapshot.byok.providers.find((p) => p.id === snapshot.provider)?.label ?? snapshot.provider}{snapshot.model ? ` · ${snapshot.model}` : ''}</span>
            <span>今日 {snapshot.byok.usage.calls}/{snapshot.byok.usage.limit} 次</span>
            <span>单次输入 ≤ {snapshot.byok.limits.inputChars} 字</span>
          </p>
        )}
      </div>

      <div ref={scroller} className="min-h-0 flex-1 space-y-3.5 overflow-y-auto px-3 py-3">
        <p className="rounded-[8px] bg-warning-soft/70 px-2.5 py-2 text-[12.5px] leading-relaxed text-warning">
          AI 生成的讲解与解答可能存在数学错误或记号混用，关键结论请以教材知识卡片和站内校验过的解析为准。
        </p>
        {messages.map((message) => (
          <Bubble key={message.id} message={message} last={message.id === lastAssistant} />
        ))}
      </div>

      <div className="shrink-0 space-y-2 border-t border-line px-3 py-2.5 max-lg:[@media(max-height:700px)]:space-y-1.5 max-lg:[@media(max-height:700px)]:py-1.5">
        {prompts.length > 0 && (
          <div className="flex flex-wrap gap-1.5 max-lg:[@media(max-height:700px)]:flex-nowrap max-lg:[@media(max-height:700px)]:overflow-x-auto max-lg:[@media(max-height:700px)]:pb-0.5 max-lg:[@media(max-height:560px)]:hidden">
            {prompts.map((prompt) => (
              <button
                key={prompt.label}
                type="button"
                onClick={() => applyPrompt(prompt)}
                title={prompt.prompt}
                className="cs-focus shrink-0 rounded-full border border-line bg-paper-raised px-2.5 py-1 text-[12.5px] text-ink-soft transition-colors hover:border-accent/50 hover:bg-accent-50 hover:text-accent-solid"
              >
                {prompt.label}
              </button>
            ))}
          </div>
        )}
        <AiReferenceBar />
        {snapshot.reference && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-ink-mute">
            <label className="inline-flex cursor-pointer items-center gap-1.5">
              <input
                type="checkbox"
                checked={snapshot.includeAnswer}
                onChange={(e) => aiStore.setIncludeAnswer(e.target.checked)}
                disabled={snapshot.mode === 'heuristic'}
                className="h-3.5 w-3.5 accent-[rgb(var(--c-accent-solid))]"
              />
              附带站内答案与解析
            </label>
            {needsPersonalConsent && (
              <label className="inline-flex cursor-pointer items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={snapshot.allowPersonalData}
                  onChange={(e) => aiStore.setAllowPersonalData(e.target.checked)}
                  className="h-3.5 w-3.5 accent-[rgb(var(--c-accent-solid))]"
                />
                允许传输我的作答内容
              </label>
            )}
            <Badge tone="neutral">{REFERENCE_KIND_LABELS[snapshot.reference.kind]}</Badge>
          </div>
        )}
        {snapshot.error && <p role="alert" className="text-[13px] leading-relaxed text-danger">{snapshot.error}</p>}
        {snapshot.notice && !snapshot.error && <p role="status" className="text-[13px] leading-relaxed text-success">{snapshot.notice}</p>}
        <div className="flex items-end gap-2">
          <textarea
            ref={textarea}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault()
                submit()
              }
            }}
            rows={variant === 'panel' ? 2 : 3}
            placeholder={snapshot.reference ? `直接提问，或写「为什么」「怎么做」「看不懂第二步」` : '向 AI 导师提问（Enter 发送，Shift+Enter 换行）'}
            className="cs-focus min-h-[44px] max-h-[min(10rem,26dvh)] flex-1 resize-y rounded-lg border border-line bg-paper-raised px-2.5 py-2 text-[15px] leading-relaxed text-ink placeholder:text-ink-faint"
          />
          {snapshot.streaming ? (
            <Button variant="secondary" size="sm" onClick={() => aiStore.stop()} aria-label="停止生成">
              <Square size={14} /> 停止
            </Button>
          ) : (
            <Button size="sm" onClick={submit} disabled={!draft.trim()} aria-label="发送提问">
              <Send size={14} /> 发送
            </Button>
          )}
        </div>
        {variant === 'panel' && (
          <p className="text-[12px] text-ink-faint max-lg:[@media(max-height:700px)]:hidden">
            需要更长的对话或历史管理？
            <Link to="/ai-tutor" onClick={() => aiStore.closePanel()} className="ml-1 text-accent-solid hover:underline">进入完整 AI 导师页</Link>
          </p>
        )}
      </div>
    </div>
  )
}
