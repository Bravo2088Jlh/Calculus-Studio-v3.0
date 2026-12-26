export const routeLoaders = {
  overview: () => import('@/pages/Overview'),
  universities: () => import('@/pages/Universities'),
  universityDetail: () => import('@/pages/UniversityDetail'),
  sectionLearn: () => import('@/pages/SectionLearn'),
  myLearning: () => import('@/pages/MyLearning'),
  knowledgeGraph: () => import('@/pages/KnowledgeGraph'),
  diagnosis: () => import('@/pages/Diagnosis'),
  knowledgeCards: () => import('@/pages/KnowledgeCards'),
  lab: () => import('@/pages/Lab'),
  labDetail: () => import('@/pages/LabDetail'),
  solver: () => import('@/pages/Solver'),
  formulaReference: () => import('@/pages/FormulaReference'),
  exercises: () => import('@/pages/Exercises'),
  randomizedQuiz: () => import('@/pages/RandomizedQuiz'),
  wrongQuestions: () => import('@/pages/WrongQuestions'),
  aiTutor: () => import('@/pages/AiTutor'),
  settings: () => import('@/pages/Settings'),
  authPage: () => import('@/pages/AuthPage'),
  adminLoginPage: () => import('@/pages/AdminLoginPage'),
  adminPage: () => import('@/pages/AdminPage'),
  accountPage: () => import('@/pages/AccountPage'),
  about: () => import('@/pages/About'),
  notFound: () => import('@/pages/NotFound'),
}

const prefetchablePaths: Record<string, () => Promise<unknown>> = {
  '/': routeLoaders.overview,
  '/universities': routeLoaders.universities,
  '/my-learning': routeLoaders.myLearning,
  '/knowledge-graph': routeLoaders.knowledgeGraph,
  '/diagnosis': routeLoaders.diagnosis,
  '/knowledge-cards': routeLoaders.knowledgeCards,
  '/lab': routeLoaders.lab,
  '/solver': routeLoaders.solver,
  '/formula-reference': routeLoaders.formulaReference,
  '/exercises': routeLoaders.exercises,
  '/randomized-quiz': routeLoaders.randomizedQuiz,
  '/wrong-questions': routeLoaders.wrongQuestions,
  '/ai-tutor': routeLoaders.aiTutor,
  '/settings': routeLoaders.settings,
  '/login': routeLoaders.authPage,
  '/register': routeLoaders.authPage,
  '/account': routeLoaders.accountPage,
  '/about': routeLoaders.about,
}

/** 侧栏悬停/按下时提前加载页面模块，点击后不再等待分包下载。 */
export function prefetchRoute(pathname: string) {
  const load = prefetchablePaths[pathname]
  if (!load) return
  void load().catch(() => {})
}