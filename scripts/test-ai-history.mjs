// G.4 生产构建回归：AI 历史对话恢复、刷新与重开、损坏/旧版数据容错。
// 需要先 `npm run build`。脚本自行启动 vite preview 与无头 Chrome，全部接口 Mock，零真实模型调用。
// 用法：node scripts/test-ai-history.mjs   （可用 PREVIEW_PORT / CDP_PORT / CHROME_PATH 覆盖）

import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const PORT = Number(process.env.PREVIEW_PORT || 4179)
const CDP_PORT = Number(process.env.CDP_PORT || 9229)
const BASE = `http://localhost:${PORT}`
const KEY = 'calculus-studio.ai.conversations.v1'
const OUT = path.join(ROOT, '.scratch', 'g4-history')
fs.mkdirSync(OUT, { recursive: true })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const buildIndex = path.join(ROOT, 'dist', 'index.html')
if (!fs.existsSync(buildIndex)) {
  console.error('未找到 dist/index.html，请先运行 npm run build')
  process.exit(2)
}
const chromePath = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
].filter(Boolean).find((p) => fs.existsSync(p))
if (!chromePath) {
  console.error('未找到 Chrome，可通过 CHROME_PATH 指定')
  process.exit(2)
}

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'cs-g4-history-'))
const preview = spawn(process.execPath, [path.join(ROOT, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--port', String(PORT), '--strictPort'], { cwd: ROOT, stdio: 'ignore' })
const chrome = spawn(chromePath, [
  '--headless=new', `--remote-debugging-port=${CDP_PORT}`, `--user-data-dir=${profile}`,
  '--no-first-run', '--disable-gpu', '--window-size=1440,900', 'about:blank',
], { stdio: 'ignore' })

function killTree(proc) {
  if (!proc || proc.exitCode !== null) return
  if (process.platform === 'win32') {
    spawn('taskkill', ['/PID', String(proc.pid), '/T', '/F'], { stdio: 'ignore' })
  } else {
    proc.kill('SIGKILL')
  }
}
process.on('exit', () => { killTree(chrome); killTree(preview); try { fs.rmSync(profile, { recursive: true, force: true }) } catch { /* ignore */ } })

async function waitFor(url, timeout = 30000) {
  const start = Date.now()
  for (;;) {
    try { if ((await fetch(url)).ok) return } catch { /* retry */ }
    if (Date.now() - start > timeout) throw new Error(`等待超时：${url}`)
    await sleep(300)
  }
}

const results = []
async function check(name, fn) {
  try {
    const detail = await fn()
    results.push({ name, ok: true, detail: detail ?? '' })
    console.log(`PASS ${name}${detail ? ' :: ' + detail : ''}`)
  } catch (error) {
    results.push({ name, ok: false, detail: String(error && error.message ? error.message : error) })
    console.log(`FAIL ${name} :: ${error && error.message ? error.message : error}`)
  }
}

let ws
try {
  await Promise.all([waitFor(`${BASE}/`), waitFor(`http://127.0.0.1:${CDP_PORT}/json/version`)])
  const targets = await (await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`)).json()
  const target = targets.find((t) => t.type === 'page')
  assert.ok(target, '未找到页面 target')

  ws = new WebSocket(target.webSocketDebuggerUrl)
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject })
  let seq = 0
  const pending = new Map()
  const handlers = new Map()
  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data)
    if (msg.id && pending.has(msg.id)) {
      const p = pending.get(msg.id)
      pending.delete(msg.id)
      msg.error ? p.reject(new Error(msg.error.message)) : p.resolve(msg.result)
    } else if (msg.method && handlers.has(msg.method)) {
      Promise.resolve().then(() => handlers.get(msg.method)(msg.params)).catch((e) => console.error(e))
    }
  }
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++seq
    pending.set(id, { resolve, reject })
    ws.send(JSON.stringify({ id, method, params }))
  })
  const ev = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true, userGesture: true })
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.text)
    return r.result.value
  }
  async function waitExpr(expression, timeout = 15000) {
    const start = Date.now()
    for (;;) {
      try { const v = await ev(expression); if (v) return v } catch { /* retry */ }
      if (Date.now() - start > timeout) throw new Error(`等待超时：${expression.slice(0, 140)}`)
      await sleep(150)
    }
  }
  const exceptions = []
  handlers.set('Runtime.exceptionThrown', ({ exceptionDetails }) => {
    exceptions.push(exceptionDetails.exception?.description || exceptionDetails.text)
  })
  await send('Page.enable')
  await send('Runtime.enable')

  async function nav(url) {
    await send('Page.navigate', { url })
    await waitExpr(`document.readyState === 'complete'`, 30000)
    await sleep(600)
    await ev(`(() => { const b = [...document.querySelectorAll('button')].find((x) => x.textContent.trim() === '开始使用'); if (b) { b.click(); return true } return false })()`)
    await sleep(200)
  }
  const appOk = async () => {
    const info = await ev(`({ body: document.body.innerText.length, root: document.querySelector('#root')?.childElementCount ?? 0 })`)
    return info.body > 30 && info.root > 0
  }
  const shot = async (name) => {
    const { data } = await send('Page.captureScreenshot', { format: 'png' })
    fs.writeFileSync(path.join(OUT, name), Buffer.from(data, 'base64'))
  }

  // 离线 Mock：/ai/state 让 AI 面板可用，其余接口保持空数据；不触达真实后端。
  const AI_STATE = {
    configured: true, inferenceEnabled: true, encryptionReady: true,
    providers: [{ id: 'mock', label: 'Mock', enabled: true, endpoint: 'https://example.invalid', docsUrl: null, keyPlaceholder: 'sk-', models: ['mock-chat'], maxOutputTokens: 2048, supportsStream: true, notice: '' }],
    connections: [{ provider: 'mock', last4: '0000', status: 'active', keyVersion: 1, createdAt: null, updatedAt: null }],
    usage: { calls: 0, limit: 50, outputTokensDefault: 2048 },
    modes: ['explain', 'heuristic', 'solve', 'wrong-analysis', 'drill', 'review'],
    limits: { inputChars: 6000, referenceChars: 4000, historyMessages: 12 },
  }
  const b64 = (s) => Buffer.from(s, 'utf8').toString('base64')
  const JSON_HEADERS = [{ name: 'content-type', value: 'application/json; charset=utf-8' }]
  await send('Fetch.enable', { patterns: [{ urlPattern: '*/functions/v1/app/api/*', requestStage: 'Request' }] })
  handlers.set('Fetch.requestPaused', async ({ requestId, request }) => {
    const url = request.url
    const reply = (code, body) => send('Fetch.fulfillRequest', { requestId, responseCode: code, responseHeaders: JSON_HEADERS, body: b64(typeof body === 'string' ? body : JSON.stringify(body)) })
    if (url.includes('/ai/state')) return reply(200, AI_STATE)
    if (/\/api\/me$/.test(url)) return reply(401, { error: 'unauthenticated' })
    if (url.includes('/sync/snapshot')) return reply(200, { schemaVersion: 1, datasets: { learning: [], practice: [], wrong: [], lab: [] }, preferences: null })
    if (url.includes('/sync/batch')) return reply(200, { results: [] })
    if (url.includes('/preferences')) return reply(200, { payload: {}, version: 1, updatedAt: new Date().toISOString() })
    return reply(404, { error: 'not_found' })
  })

  const now = Date.now()
  const VALID = [{
    id: 'phase-g4-conv-1',
    title: 'G.4 历史对话恢复验证',
    createdAt: now - 60000,
    updatedAt: now - 30000,
    messages: [
      { id: 'm1', role: 'user', content: '请解释极限的 ε-δ 定义。', at: now - 50000, mode: 'explain', status: 'done' },
      { id: 'm2', role: 'assistant', content: 'ε-δ 定义：对任意 ε>0，存在 δ>0，使得当 0<|x-x₀|<δ 时，|f(x)-A|<ε。', at: now - 40000, mode: 'explain', status: 'done' },
    ],
  }]
  const LEGACY = [
    {
      id: 'legacy-conv-1',
      title: '旧版对话（无 id/status 字段）',
      createdAt: now - 900000,
      updatedAt: now - 800000,
      messages: [
        { role: 'user', content: '旧版消息：这一步为什么能直接代入？', at: now - 850000 },
        { role: 'assistant', content: '因为函数在该点连续，可以直接代入求极限。', at: now - 840000 },
      ],
    },
    null,
    'garbage',
    { id: 'bad-conv', messages: 'not-an-array' },
    {
      id: 'partial-conv',
      title: '部分损坏的对话',
      createdAt: now - 700000,
      updatedAt: now - 600000,
      messages: [
        { role: 'assistant', content: '这条消息应该被保留。', at: now - 650000 },
        null,
        { role: 'system', content: '非法角色', at: now - 640000 },
        { role: 'user', content: 123, at: now - 630000 },
      ],
    },
  ]
  const seed = async (value) => {
    await ev(`localStorage.setItem(${JSON.stringify(KEY)}, ${JSON.stringify(JSON.stringify(value))})`)
  }
  const raw = () => ev(`localStorage.getItem(${JSON.stringify(KEY)})`)

  // ---------- A. 正常历史：刷新、关闭重开、页面恢复 ----------
  await nav(`${BASE}/`)
  await ev('localStorage.clear()')
  exceptions.length = 0
  await seed(VALID)
  await nav(`${BASE}/`)
  await check('A1 有历史对话时刷新不白屏', () => { assert.deepEqual(exceptions, []); return `exceptions=${exceptions.length}` })
  await check('A2 刷新后页面正常渲染', async () => assert.ok(await appOk(), 'root 或正文为空'))
  await check('A3 刷新后历史数据完整保留', async () => {
    const stored = JSON.parse(await raw())
    assert.equal(stored.length, 1)
    assert.equal(stored[0].id, 'phase-g4-conv-1')
    assert.equal(stored[0].messages.length, 2)
    return '1 条对话 / 2 条消息'
  })

  exceptions.length = 0
  await send('Page.navigate', { url: 'about:blank' })
  await sleep(300)
  await nav(`${BASE}/`)
  await check('A4 关闭后重新打开网站正常', async () => { assert.deepEqual(exceptions, []); assert.ok(await appOk()); return '无异常' })

  await nav(`${BASE}/ai-tutor`)
  await waitExpr(`document.body.innerText.includes('对话历史')`)
  await check('A5 对话历史列表恢复标题与消息数', async () => {
    const text = await ev('document.body.innerText')
    assert.ok(text.includes('G.4 历史对话恢复验证'))
    assert.ok(text.includes('2 条消息'))
    return '列表显示 1 条对话、2 条消息'
  })
  await ev(`(() => { const b = [...document.querySelectorAll('button')].find((x) => x.textContent.includes('G.4 历史对话恢复验证')); b?.click(); return !!b })()`)
  await waitExpr(`document.body.innerText.includes('请解释极限的 ε-δ 定义。')`)
  await check('A6 选中历史对话后消息可完整恢复', async () => {
    const text = await ev('document.body.innerText')
    assert.ok(text.includes('请解释极限的 ε-δ 定义。'))
    assert.ok(text.includes('存在 δ>0'))
    return '2 条历史消息均渲染'
  })
  await shot('g4-history-valid-restored.png')

  // ---------- B. 损坏 / 旧版本数据容错 ----------
  await nav(`${BASE}/`)
  await seed(LEGACY)
  exceptions.length = 0
  await nav(`${BASE}/`)
  await check('B1 混合损坏数据时刷新不白屏', async () => { assert.deepEqual(exceptions, []); assert.ok(await appOk()); return 'exceptions=0，页面正常' })
  await check('B2 原始存储未被清空', async () => { assert.equal(JSON.parse(await raw()).length, 5); return '5 条原始记录仍在' })

  await nav(`${BASE}/ai-tutor`)
  await waitExpr(`document.body.innerText.includes('对话历史')`)
  await check('B3 旧版与部分损坏对话仍可列出', async () => {
    const text = await ev('document.body.innerText')
    assert.ok(text.includes('旧版对话（无 id/status 字段）'))
    assert.ok(text.includes('部分损坏的对话'))
    return '2 条有效对话被保留'
  })
  await ev(`(() => { const b = [...document.querySelectorAll('button')].find((x) => x.textContent.includes('旧版对话（无 id/status 字段）')); b?.click(); return !!b })()`)
  await waitExpr(`document.body.innerText.includes('旧版消息：这一步为什么能直接代入？')`)
  await check('B4 旧版消息（缺 id/status）正常恢复', async () => {
    const text = await ev('document.body.innerText')
    assert.ok(text.includes('可以直接代入求极限'))
    return '旧版消息已渲染'
  })
  await shot('g4-history-legacy-restored.png')

  await nav(`${BASE}/`)
  await ev(`localStorage.setItem(${JSON.stringify(KEY)}, '"oops"')`)
  exceptions.length = 0
  await nav(`${BASE}/`)
  await check('B5 顶层类型错误数据不白屏且原值保留', async () => {
    assert.deepEqual(exceptions, [])
    assert.ok(await appOk())
    assert.equal(await raw(), '"oops"')
    return '页面正常，存储未被改写'
  })
  await ev(`localStorage.setItem(${JSON.stringify(KEY)}, '{bad-json')`)
  exceptions.length = 0
  await nav(`${BASE}/`)
  await check('B6 非法 JSON 不白屏且原值保留', async () => {
    assert.deepEqual(exceptions, [])
    assert.ok(await appOk())
    assert.equal(await raw(), '{bad-json')
    return '页面正常，存储未被改写'
  })
  await shot('g4-history-corrupt-boot.png')

  const failed = results.filter((r) => !r.ok)
  fs.writeFileSync(path.join(OUT, 'result.json'), JSON.stringify({ ranAt: new Date().toISOString(), base: BASE, results }, null, 2))
  console.log(`\n${results.length - failed.length}/${results.length} 通过`)
  if (failed.length) process.exitCode = 1
} catch (error) {
  console.error('测试执行失败：', error)
  process.exitCode = 1
} finally {
  try { ws?.close() } catch { /* ignore */ }
  killTree(chrome)
  killTree(preview)
}
