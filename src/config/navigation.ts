import {
  BookX,
  Compass,
  FlaskConical,
  GraduationCap,
  Home,
  Info,
  Layers,
  LineChart,
  Network,
  PencilLine,
  Settings,
  Shuffle,
  Sigma,
  Sparkles,
  Stethoscope,
  type LucideIcon,
} from 'lucide-react'

export interface NavItem {
  path: string
  label: string
  icon: LucideIcon
  group: 'main' | 'tools' | 'system'
  preview?: boolean
  /** 只用于标题与路由归属，不出现在侧栏与搜索索引里 */
  hidden?: boolean
  description: string
}

export const NAV_ITEMS: NavItem[] = [
  { path: '/', label: '总览', icon: Home, group: 'main', description: '平台首页与学习概览' },
  { path: '/universities', label: '教材版本', icon: GraduationCap, group: 'main', description: '三个教材版本独立课程体系' },
  { path: '/my-learning', label: '我的学习', icon: LineChart, group: 'main', description: '学习进度、记录与统计' },
  { path: '/knowledge-graph', label: '知识图谱', icon: Network, group: 'main', description: '三版教材知识依赖 · 掌握诊断 · 个性化学习路径' },
  { path: '/diagnosis', label: '快速诊断', icon: Stethoscope, group: 'main', description: '按已学章节抽取 8–10 道题做知识诊断' },
  { path: '/knowledge-cards', label: '知识卡片', icon: Layers, group: 'tools', description: '概念、定理、公式与方法卡片' },
  { path: '/lab', label: '数学实验室', icon: FlaskConical, group: 'tools', description: '极限、导数、积分、泰勒展开、微分方程与多元函数微积分的交互实验' },
  { path: '/solver', label: '引导解题', icon: Compass, group: 'tools', description: '按教材、章和小节选择引导题目' },
  { path: '/formula-reference', label: '公式速查', icon: Sigma, group: 'tools', description: '核心公式手册 · 主题检索与复制' },
  { path: '/exercises', label: '习题中心', icon: PencilLine, group: 'tools', description: '版本 · 章节 · 难度筛选练习' },
  { path: '/randomized-quiz', label: '随机化题库', icon: Shuffle, group: 'tools', description: '动态命题 · 自适应组卷 · 错题重练 · 学习档案' },
  { path: '/wrong-questions', label: '错题本', icon: BookX, group: 'tools', description: '错题整理与复习闭环' },
  { path: '/ai-tutor', label: 'AI 导师', icon: Sparkles, group: 'tools', description: '自带模型服务与 API Key（BYOK）· 携带站内资源上下文答疑' },
  { path: '/settings', label: '设置', icon: Settings, group: 'system', description: '偏好、主题与账户' },
  { path: '/about', label: '关于本站', icon: Info, group: 'system', description: '内容来源、质量声明与使用说明' },
  { path: '/login', label: '登录', icon: GraduationCap, group: 'system', hidden: true, description: '登录账号并同步学习档案' },
  { path: '/register', label: '注册', icon: GraduationCap, group: 'system', hidden: true, description: '创建 Calculus Studio 账号' },
  { path: '/account', label: '个人中心', icon: GraduationCap, group: 'system', hidden: true, description: '账号、学习档案与云端同步' },
]

export const NAV_GROUPS: { key: NavItem['group']; label: string }[] = [
  { key: 'main', label: '导航' },
  { key: 'tools', label: '学习工具' },
  { key: 'system', label: '系统' },
]

export function findNav(pathname: string): NavItem | undefined {
  if (pathname === '/') return NAV_ITEMS[0]
  return NAV_ITEMS.find((item) => item.path !== '/' && pathname.startsWith(item.path))
}
