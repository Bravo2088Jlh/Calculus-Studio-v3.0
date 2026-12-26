import type { QuizChapterId, QuizChapterMeta, QuizDifficulty } from '@/quiz/types'

export const QUIZ_CHAPTERS: QuizChapterMeta[] = [
  {
    id: 1,
    title: '函数与极限',
    shortTitle: '第一章',
    topics: ['函数定义域与值域', '函数的基本性质', '复合函数与反函数', '数列极限', '函数极限', '无穷小与无穷大', '极限四则运算', '两个重要极限', '无穷小等价替换', '极限存在准则'],
  },
  {
    id: 2,
    title: '连续与导数',
    shortTitle: '第二章',
    topics: ['函数连续性', '间断点分类', '闭区间连续函数性质', '导数定义', '左右导数', '求导基本公式', '复合函数求导', '隐函数求导', '参数方程求导', '高阶导数', '微分及其应用'],
  },
  {
    id: 3,
    title: '微分中值定理与导数应用',
    shortTitle: '第三章',
    topics: ['罗尔定理', '拉格朗日中值定理', '柯西中值定理', '洛必达法则', '函数单调性', '极值与最值', '凹凸性', '拐点', '渐近线', '函数图像分析'],
  },
  {
    id: 4,
    title: '不定积分',
    shortTitle: '第四章',
    topics: ['原函数与不定积分', '基本积分公式', '第一类换元积分法', '第二类换元积分法', '分部积分法', '有理函数积分', '三角函数积分', '简单无理函数积分'],
  },
]

export const DIFFICULTY_LABELS: Record<QuizDifficulty, string> = {
  basic: '基础',
  intermediate: '进阶',
  advanced: '提升',
  exam: '考研',
}

export const CHAPTER_BY_ID = Object.fromEntries(QUIZ_CHAPTERS.map((chapter) => [chapter.id, chapter])) as Record<QuizChapterId, QuizChapterMeta>
