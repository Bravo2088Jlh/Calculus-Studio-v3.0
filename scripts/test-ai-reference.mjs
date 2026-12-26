import { buildSync } from 'esbuild'
import { createRequire } from 'node:module'

// localStorage 桩：前端 store 会持久化对话，Node 环境需要一个可检查的内存实现。
const bucket = new Map()
globalThis.localStorage = {
  getItem: (key) => (bucket.has(key) ? bucket.get(key) : null),
  setItem: (key, value) => { bucket.set(key, String(value)) },
  removeItem: (key) => { bucket.delete(key) },
  clear: () => bucket.clear(),
  key: (index) => [...bucket.keys()][index] ?? null,
  get length() { return bucket.size },
  dump: () => [...bucket.entries()].map(([k, v]) => `${k}=${v}`).join('\n'),
}

const result = buildSync({
  entryPoints: ['tests/ai-reference.test.ts'],
  bundle: true,
  platform: 'node',
  format: 'cjs',
  write: false,
  minifyIdentifiers: true,
  tsconfig: 'tsconfig.app.json',
  loader: { '.css': 'empty', '.ttf': 'empty', '.woff': 'empty', '.woff2': 'empty' },
  define: { 'process.env.NODE_ENV': '"production"', 'import.meta.env.BASE_URL': '"/"', 'import.meta.env.VITE_GITHUB_PAGES': '""' },
  logLevel: 'silent',
})
new Function('require', result.outputFiles[0].text)(createRequire(import.meta.url))