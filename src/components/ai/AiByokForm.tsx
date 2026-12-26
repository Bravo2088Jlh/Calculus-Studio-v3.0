import { useRef, useState } from 'react'
import { ExternalLink, KeyRound, Loader2, ShieldCheck, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { aiStore, useAi, type AiProvider } from '@/services/ai'

function providerModels(provider: AiProvider | undefined) {
  return provider?.models ?? []
}

/** BYOK 配置表单：设置页与 AI 面板共用，密钥只在提交瞬间存在于内存。 */
export function AiByokForm({ compact = false }: { compact?: boolean }) {
  const { byok, busy, error, notice, provider: chosen, model } = useAi()
  const providers = (byok?.providers ?? []).filter((p) => p.enabled)
  const keyRef = useRef<HTMLInputElement>(null)
  const [provider, setProvider] = useState(() => chosen || providers[0]?.id || 'deepseek')
  const [inputModel, setInputModel] = useState(model)
  const active = providers.find((p) => p.id === provider)
  const existing = byok?.connections.find((c) => c.provider === provider)
  const models = providerModels(active)

  const submit = async () => {
    const apiKey = keyRef.current?.value ?? ''
    const saved = await aiStore.saveConnection({ provider, apiKey, model: inputModel })
    if (saved && keyRef.current) keyRef.current.value = ''
  }

  return (
    <div className={`space-y-3 ${compact ? '' : 'rounded-[10px] border border-line bg-paper-raised p-4'}`}>
      <div>
        <label className="mb-1.5 block text-[13.5px] font-medium text-ink-soft" htmlFor="ai-provider">模型服务商</label>
        <select
          id="ai-provider"
          value={provider}
          onChange={(e) => { setProvider(e.target.value); setInputModel('') }}
          className="cs-focus h-9 w-full rounded-lg border border-line bg-paper-raised px-2.5 text-[15px] text-ink"
        >
          {providers.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
        </select>
        {active?.notice && <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-mute">{active.notice}</p>}
        {active?.docsUrl && (
          <a
            href={active.docsUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-1.5 inline-flex items-center gap-1 text-[12.5px] text-accent-solid hover:underline"
          >
            官方接口文档 <ExternalLink size={11} />
          </a>
        )}
      </div>

      <div>
        <label className="mb-1.5 block text-[13.5px] font-medium text-ink-soft" htmlFor="ai-model">模型名</label>
        <input
          id="ai-model"
          list="ai-model-options"
          value={inputModel}
          onChange={(e) => setInputModel(e.target.value)}
          placeholder={models[0] ? `默认 ${models[0]}` : '填写服务商控制台里的模型名'}
          autoComplete="off"
          className="cs-focus h-9 w-full rounded-lg border border-line bg-paper-raised px-2.5 text-[15px] text-ink placeholder:text-ink-faint"
        />
        <datalist id="ai-model-options">
          {models.map((m) => <option key={m} value={m} />)}
        </datalist>
        <p className="mt-1.5 text-[12.5px] text-ink-mute">端点固定为服务商官方地址，本站不接受自定义 URL。</p>
      </div>

      <div>
        <label className="mb-1.5 block text-[13.5px] font-medium text-ink-soft" htmlFor="ai-key">API Key</label>
        <input
          id="ai-key"
          ref={keyRef}
          type="password"
          autoComplete="new-password"
          placeholder={existing ? `已保存（尾号 ${existing.last4}），留空则只更新模型名` : active?.keyPlaceholder || '粘贴你的 API Key'}
          className="cs-focus h-9 w-full rounded-lg border border-line bg-paper-raised px-2.5 font-mono text-[14px] text-ink placeholder:font-sans placeholder:text-ink-faint"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={() => void submit()} loading={busy === 'save'} disabled={!provider}>
          <KeyRound size={14} /> {existing ? '更新密钥' : '保存密钥'}
        </Button>
        <Button
          size="sm"
          variant="secondary"
          disabled={busy === 'test' || !existing}
          onClick={() => void aiStore.testConnection({ provider, model: inputModel })}
        >
          {busy === 'test' ? <Loader2 size={14} className="animate-spin" /> : <ShieldCheck size={14} />} 测试连接
        </Button>
        {existing && (
          <Button
            size="sm"
            variant="ghost"
            disabled={busy === 'delete'}
            onClick={() => { if (keyRef.current) keyRef.current.value = ''; void aiStore.deleteConnection(provider) }}
          >
            <Trash2 size={14} /> 删除该密钥
          </Button>
        )}
      </div>

      {error && <p role="alert" className="text-[13.5px] leading-relaxed text-danger">{error}</p>}
      {notice && !error && <p role="status" className="text-[13.5px] leading-relaxed text-success">{notice}</p>}

      <div className="rounded-[8px] bg-paper-sunken/70 px-3 py-2.5 text-[12.5px] leading-relaxed text-ink-mute">
        <p>· 密钥经 HTTPS 提交后由服务端 AES-GCM 加密入库，浏览器不留明文，只回显尾号。</p>
        <p>· 只有你本人能使用这条连接；管理员无法查看密钥内容。</p>
        <p>· 推理费用在你的服务商账号结算，本站不代付、也不承诺免费额度。</p>
        <p>· 已配置：{byok?.connections.length ?? 0} 家服务商{byok?.configured ? '' : '（还没有保存任何密钥）'}</p>
      </div>

      {!byok?.inferenceEnabled && byok?.configured && (
        <p className="text-[13px] text-danger">
          本站当前缺少密钥加密能力，推理已停用；密钥不会被明文保存。
        </p>
      )}
      {!compact && providers.length === 0 && (
        <p className="text-[13px] text-ink-mute">服务端未返回可用服务商，AI 导师暂不可用。</p>
      )}
      {!compact && !byok && (
        <p className="text-[13px] text-ink-mute">
          未登录时无法读取模型配置，请先<Link to="/login" className="mx-1 text-accent-solid underline">登录</Link>。
        </p>
      )}
    </div>
  )
}
