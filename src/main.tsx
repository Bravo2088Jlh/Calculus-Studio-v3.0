import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { AppProvider } from '@/context/AppContext'
import { startClockTheme } from '@/services/theme'
import { isLocalDesktop } from '@/services/runtime'
import './index.css'

// 先按时间定调再渲染，避免深色时段先闪一次浅色首屏
startClockTheme()

const root = ReactDOM.createRoot(document.getElementById('root')!)
// 与 Vite 的 base 保持一致：根路径部署为 `/`，GitHub Pages 项目站点为 `/Calculus-Studio-v3.0`。
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

/**
 * 旧题库档案（含动态题恢复）不阻塞首屏：渲染完成后再按需加载题库模块。
 * 读取失败时重试，仍失败则保留本机已存数据并在控制台留痕。
 */
async function bootQuizBank(attempt = 0): Promise<void> {
  try {
    const { initializeQuizBank } = await import('@/services/quizBank')
    await initializeQuizBank()
  } catch (error) {
    if (attempt < 2) {
      window.setTimeout(() => void bootQuizBank(attempt + 1), 1200 * (attempt + 1))
      return
    }
    console.error('旧练习档案暂时无法读取', error)
  }
}

async function startApp() {
  // 会话恢复不再阻塞首屏：先渲染，再由 AppProvider 异步恢复。
  // 否则账号服务冷启动期间整站白屏，含管理员页在内的任何路由都无法先显示。
  const localMode = await isLocalDesktop()
  root.render(
    <React.StrictMode>
      <BrowserRouter basename={basename} future={{ v7_relativeSplatPath: true }}>
        <AppProvider localMode={localMode} initialAuthPending={!localMode}>
          <App />
        </AppProvider>
      </BrowserRouter>
    </React.StrictMode>,
  )
  void bootQuizBank()
}

void startApp()
