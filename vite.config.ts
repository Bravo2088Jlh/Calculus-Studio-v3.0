import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(fileURLToPath(import.meta.url))
// GitHub Pages 项目站点部署在 /<仓库名>/ 子路径；仅在 Pages 构建时启用，本地开发与 Qoder 部署保持根路径。
const githubPages = process.env.VITE_GITHUB_PAGES === 'true'

/**
 * 单入口 SPA 里，被多个懒加载路由共享的教材/习题数据会被 Rollup 提升进入口 chunk；
 * 这里按数据域显式分块，确保它们只随真正引用它们的页面按需加载。
 */
function manualChunks(id: string): string | undefined {
  // Vite 预加载辅助函数必须留在已预载的 vendor 块；否则会被并入教材/题库块，反向把大数据带进入口。
  if (id.includes('vite/preload-helper')) return 'vendor'
  if (id.includes('node_modules')) {
    if (id.includes('/katex/')) return 'katex'
    if (id.includes('/react/') || id.includes('/react-dom/') || id.includes('/react-router') ||
      id.includes('/scheduler/') || id.includes('/@remix-run/')) return 'vendor'
    return 'vendor-misc'
  }
  const normalized = id.replace(/\\/g, '/')
  const match = normalized.match(/\/src\/(data|quiz)\/(.+)$/)
  if (!match) return
  const [scope, rest] = [match[1], match[2]]
  if (scope === 'quiz') return 'quiz-engine'
  if (rest.startsWith('dut/')) return 'data-dut'
  if (rest.startsWith('tongji/')) return 'data-tongji'
  if (rest.startsWith('pku/')) return 'data-pku'
  if (rest.startsWith('enhancements/')) return 'data-enhancements'
  // 跨教材精选与课后习题互相引用（crossProblems ← exercises/versions），必须同块避免循环 chunk。
  if (rest.startsWith('exercises/') || rest.startsWith('cross/') || rest.startsWith('crossProblems')) return 'data-exercises'
  if (rest.startsWith('quiz-bank/')) return 'data-quiz'
}

export default defineConfig({
  base: githubPages ? '/Calculus-Studio-v3.0/' : '/',
  plugins: [react()],
  resolve: {
    alias: { '@': path.resolve(root, 'src') },
  },
  server: {
    port: 5173,
    strictPort: true,
    open: true,
  },
  preview: {
    port: 4173,
    strictPort: true,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks,
      },
    },
  },
})
