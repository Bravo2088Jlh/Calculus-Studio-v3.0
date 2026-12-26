import type { CourseCard, CourseExample } from '@/data/types'
import type { Exercise } from '@/data/exercises/types'
import type { CrossProblem } from '@/data/crossProblems'
import type { QuizAttempt, QuizQuestion } from '@/quiz/types'
import { QUIZ_SELF_GRADE_LABEL } from '@/quiz/types'
import type { FormulaGroup, FormulaTopic } from '@/data/formulaReference'
import type { KnowledgeGraphNode, GraphNodeContent } from '@/data/knowledgeGraphTypes'
import type { SolverPayload } from './solverBridge'
import { solverPathFor } from './solverBridge'
import type { WrongItem } from './practice'
import type { DiagnosisReport } from './learningEngine/diagnosis'
import { ERROR_CATEGORY_LABEL } from './learningEngine/errorAnalysis'
import { findChapter, findSection } from '@/data/courses'
import { getUniversity } from '@/data/universities'
import { QUIZ_QUESTION_BY_ID } from '@/data/quiz-bank'
import { QUIZ_CHAPTERS } from '@/data/quiz-bank/chapters'
import { reviewUrlForQuizTopic, sectionLinks } from './knowledgeLinks'
import { exerciseById } from '@/data/exercises'
import type { AiLink, AiReference, ReferenceKind, TeachingMode } from './ai'

const STEM_LIMIT = 11000

function trim(value: string | undefined, max = 4000): string {
  const text = (value ?? '').replace(/\r\n?/g, '\n').trim()
  return text.length > max ? `${text.slice(0, max)}…` : text
}

/** 章节归属与教材标签：只取仓库里真实存在的元数据，缺失就留空。 */
function locate(universityId?: string, sectionId?: string) {
  const university = getUniversity(universityId)
  const section = findSection(universityId, sectionId)
  const chapter = section ? findChapter(universityId, section.chapterId) : undefined
  return {
    textbook: university ? `${university.shortName}${university.textbook}` : '',
    chapter: chapter ? `第${chapter.number}章 ${chapter.title}` : '',
    sectionId: section?.id ?? sectionId ?? '',
    sectionTitle: section ? `${section.number} ${section.title}` : '',
    section,
  }
}

/** 站内链接必须来自真实索引；sectionLinks 找不到小节时返回 null，此时不附任何链接。 */
function siteLinks(universityId: string | undefined, sectionId: string | undefined): AiLink[] {
  const links = sectionLinks(universityId, sectionId)
  if (!links) return []
  const items: AiLink[] = [{ url: links.cardsUrl, label: '本小节知识卡片' }]
  if (links.exerciseCount > 0) items.push({ url: links.exercisesUrl, label: `本小节课后练习（${links.exerciseCount} 题）` })
  if (links.crossCount > 0) items.push({ url: links.crossUrl, label: '本小节跨教材精选' })
  if (links.quiz) items.push({ url: links.quizUrl!, label: `随机训练：${links.quiz.topic}` })
  items.push({ url: links.graphUrl, label: '知识图谱中的位置' })
  return items.slice(0, 6)
}

function conceptsOf(universityId: string | undefined, sectionId: string | undefined, extra: string[] = []): string[] {
  const links = sectionLinks(universityId, sectionId)
  const names = [...(links?.concepts.map((c) => c.title) ?? []), ...extra]
  return [...new Set(names.map((n) => trim(n, 40)).filter(Boolean))].slice(0, 12)
}

export function cardReference(universityId: string, card: CourseCard): AiReference {
  const at = locate(universityId, card.sectionId)
  const body = [card.brief, ...card.body, ...(card.derivation ? [`推导要点：${card.derivation}`] : [])].join('\n\n')
  return {
    kind: 'knowledge-card',
    resourceId: card.id,
    title: trim(card.title, 120),
    textbook: at.textbook,
    chapter: at.chapter,
    sectionId: at.sectionId,
    sectionTitle: at.sectionTitle,
    stem: trim(body, STEM_LIMIT),
    formulas: (card.formulas ?? []).map((f) => trim(f, 400)).filter(Boolean).slice(0, 24),
    concepts: conceptsOf(universityId, card.sectionId),
    links: siteLinks(universityId, card.sectionId),
    includeAnswer: false,
    allowPersonalData: false,
  }
}

export function exampleReference(universityId: string, example: CourseExample): AiReference {
  const at = locate(universityId, example.sectionId)
  const parts = [
    `题目：${example.problem}`,
    example.approach ? `思路：${example.approach}` : '',
    example.solution.length ? `解析：\n${example.solution.join('\n')}` : '',
  ].filter(Boolean)
  return {
    kind: 'course-example',
    resourceId: example.id,
    title: trim(`${example.label ?? '例题'} ${at.sectionTitle}`, 120),
    textbook: at.textbook,
    chapter: at.chapter,
    sectionId: at.sectionId,
    sectionTitle: at.sectionTitle,
    stem: trim(parts.join('\n\n'), STEM_LIMIT),
    formulas: (at.section?.cards.flatMap((c) => c.formulas ?? []) ?? []).slice(0, 8),
    concepts: conceptsOf(universityId, example.sectionId, example.knowledgePoints ?? []),
    links: siteLinks(universityId, example.sectionId),
    correctAnswer: trim(example.answer ?? '', 1500),
    explanation: trim(example.keyMethod ? `关键方法：${example.keyMethod}` : '', 4000),
    includeAnswer: false,
    allowPersonalData: false,
  }
}

export function exerciseReference(universityId: string, ex: Exercise, userAnswer = ''): AiReference {
  const at = locate(universityId, ex.sectionId)
  return {
    kind: 'exercise',
    resourceId: ex.id,
    title: trim(`${at.sectionTitle || ex.sectionId} · ${ex.difficulty}练习`, 120),
    textbook: at.textbook,
    chapter: at.chapter,
    sectionId: at.sectionId,
    sectionTitle: at.sectionTitle,
    stem: trim(ex.stem, STEM_LIMIT),
    options: (ex.options ?? []).map((o) => trim(o, 300)).filter(Boolean).slice(0, 8),
    formulas: [],
    concepts: conceptsOf(universityId, ex.sectionId),
    links: siteLinks(universityId, ex.sectionId),
    userAnswer: trim(userAnswer, 2000),
    correctAnswer: trim(ex.answerLatex ?? ex.answer ?? '', 1500),
    explanation: trim([...(ex.analysis ?? []), ex.hint ?? ''].filter(Boolean).join('\n'), 4000),
    includeAnswer: false,
    allowPersonalData: false,
  }
}

export function crossReference(universityId: string, p: CrossProblem, userAnswer = ''): AiReference {
  const at = locate(universityId, p.sectionId)
  return {
    kind: 'cross-problem',
    resourceId: p.id,
    title: trim(`${p.source} · ${at.sectionTitle || p.sectionId}`, 120),
    textbook: at.textbook,
    chapter: at.chapter,
    sectionId: at.sectionId,
    sectionTitle: at.sectionTitle,
    stem: trim(p.stem, STEM_LIMIT),
    options: (p.options ?? []).map((o) => trim(o, 300)).filter(Boolean).slice(0, 8),
    concepts: conceptsOf(universityId, p.sectionId),
    links: siteLinks(universityId, p.sectionId),
    userAnswer: trim(userAnswer, 2000),
    correctAnswer: trim(p.answer.join('\n'), 1500),
    explanation: trim((p.hint ?? []).join('\n'), 4000),
    includeAnswer: false,
    allowPersonalData: false,
  }
}

export function quizReference(universityId: string | undefined, question: QuizQuestion, userAnswer = ''): AiReference {
  const chapter = QUIZ_CHAPTERS.find((c) => c.id === question.chapter)
  const options = question.kind === 'choice'
    ? question.options.map((o) => `${o.id}. ${trim(o.text, 300)}`)
    : question.kind === 'truefalse'
      ? ['A. 正确', 'B. 错误']
      : []
  const answer = question.kind === 'choice'
    ? question.answer
    : question.kind === 'truefalse'
      ? question.answer === 'true' ? '正确' : '错误'
      : trim(question.answerText ?? '', 1500)
  const explanation = question.kind === 'choice' || question.kind === 'truefalse'
    ? trim(question.explanation.join('\n'), 4000)
    : trim([...question.solution, ...question.keySteps.map((s, i) => `关键步 ${i + 1}：${s}`)].join('\n'), 4000)
  const reviewUrl = reviewUrlForQuizTopic(question.topic, universityId)
  return {
    kind: 'quiz-question',
    resourceId: question.id,
    title: trim(`${chapter?.shortTitle ?? '第'}${question.chapter} · ${question.topic}`, 120),
    textbook: question.textbook ?? '',
    chapter: chapter ? `第${chapter.id}章 ${chapter.title}` : '',
    sectionTitle: question.topic,
    stem: trim(question.stem, STEM_LIMIT),
    options: options.slice(0, 8),
    concepts: [question.topic],
    links: reviewUrl ? [{ url: reviewUrl, label: `复习知识点：${question.topic}` }] : [],
    userAnswer: trim(userAnswer, 2000),
    correctAnswer: trim(answer, 1500),
    explanation,
    includeAnswer: false,
    allowPersonalData: false,
  }
}

export function guidedReference(payload: SolverPayload, userAnswer = ''): AiReference {
  const at = locate(payload.textbook, payload.section)
  return {
    kind: 'guided-problem',
    resourceId: payload.id,
    title: trim(payload.title, 120),
    textbook: at.textbook || payload.textbook,
    chapter: at.chapter,
    sectionId: at.sectionId || payload.section,
    sectionTitle: at.sectionTitle || payload.section,
    stem: trim(payload.statement, STEM_LIMIT),
    options: (payload.options ?? []).map((o) => trim(o.label, 300)).filter(Boolean).slice(0, 8),
    concepts: conceptsOf(payload.textbook, payload.section),
    links: [...siteLinks(payload.textbook, payload.section), { url: solverPathFor(payload.id), label: '引导式解题' }].slice(0, 6),
    userAnswer: trim(userAnswer, 2000),
    correctAnswer: trim(payload.answerShow ?? '', 1500),
    explanation: trim((payload.hints ?? []).join('\n'), 4000),
    includeAnswer: false,
    allowPersonalData: false,
  }
}

export function wrongReference(universityId: string, item: WrongItem): AiReference {
  const ex = exerciseById(item.exerciseId)
  const at = locate(universityId, item.sectionId)
  const mistake = item.guidedMistake ? `引导解题出错处：${item.guidedMistake.step}；当时的作答：${item.guidedMistake.answer}` : ''
  return {
    kind: 'wrong-question',
    resourceId: item.exerciseId,
    title: trim(`${at.sectionTitle || item.sectionId} · 错题（错 ${item.wrongCount} 次）`, 120),
    textbook: at.textbook,
    chapter: at.chapter,
    sectionId: at.sectionId,
    sectionTitle: at.sectionTitle,
    stem: trim(ex?.stem ?? '', STEM_LIMIT),
    options: (ex?.options ?? []).map((o) => trim(o, 300)).filter(Boolean).slice(0, 8),
    concepts: conceptsOf(universityId, item.sectionId),
    links: siteLinks(universityId, item.sectionId),
    // 个人作答只在用户明确授权后才会真正发送，这里仅随引用一起登记。
    userAnswer: trim([item.lastUserAnswer, mistake].filter(Boolean).join('\n'), 2000),
    correctAnswer: trim(ex?.answerLatex ?? ex?.answer ?? '', 1500),
    explanation: trim((ex?.analysis ?? []).join('\n'), 4000),
    includeAnswer: false,
    allowPersonalData: false,
  }
}

/** 历史试卷解析：整卷统计 + 逐题错因索引，取自本地真实练习记录。 */
export function paperReference(attempt: QuizAttempt, universityId: string | undefined): AiReference {
  const lines = attempt.answers.map((answer, index) => {
    const question = QUIZ_QUESTION_BY_ID.get(answer.questionId)
    const selected = answer.answer ?? '未作答'
    const grade = answer.selfGrade ? `｜自评 ${QUIZ_SELF_GRADE_LABEL[answer.selfGrade]}` : ''
    return `${index + 1}. [${answer.correct ? '正确' : '错误'}] ${trim(question?.topic ?? answer.questionId, 40)}｜作答 ${trim(String(selected), 40)}${grade}`
  })
  const wrongTopics = [...new Set(
    attempt.answers.filter((a) => !a.correct).map((a) => QUIZ_QUESTION_BY_ID.get(a.questionId)?.topic ?? ''),
  )].filter(Boolean)
  const reviewUrl = wrongTopics.length ? reviewUrlForQuizTopic(wrongTopics[0], universityId) : null
  const started = new Date(attempt.submittedAt)
  const topics = [...new Set(attempt.answers.map((a) => QUIZ_QUESTION_BY_ID.get(a.questionId)?.topic ?? '').filter(Boolean))]
  return {
    kind: 'paper-analysis',
    resourceId: attempt.id,
    title: trim(`历史试卷 · ${started.toLocaleString('zh-CN')} · 共 ${attempt.total} 题`, 120),
    textbook: attempt.config.textbook ?? '',
    chapter: attempt.config.chapters.map((c) => `第${c}章`).join('、'),
    sectionTitle: attempt.config.mode ?? '随机练习',
    stem: trim(`试卷范围：${attempt.config.chapters.map((c) => `第${c}章`).join('、')}；模式 ${attempt.config.mode}；共 ${attempt.total} 题。\n涉及知识点：${topics.join('、')}`, STEM_LIMIT),
    concepts: wrongTopics.slice(0, 12),
    links: reviewUrl ? [{ url: reviewUrl, label: '错题知识点复习' }] : [],
    userAnswer: trim(`整卷得分 ${attempt.score} 分，客观题正确率 ${attempt.accuracy}%。\n逐题结果：\n${lines.join('\n')}`, 6000),
    correctAnswer: '',
    explanation: '',
    includeAnswer: false,
    allowPersonalData: false,
  }
}

/** 快速诊断报告：把本机真实作答结果交给 AI 导师解读，不携带任何结论。 */
export function diagnosisReference(params: {
  sessionId: string
  universityId: string
  report: DiagnosisReport
}): AiReference {
  const { report } = params
  const at = locate(params.universityId)
  const lines = report.findings.map((finding) => {
    const categories = finding.errorCategories
      .map((item) => `${ERROR_CATEGORY_LABEL[item.category]} × ${item.count}`)
      .join('、')
    return `【${finding.sectionTitle}】答对 ${finding.correct}/${finding.total}；涉及知识点：${finding.conceptTitles.join('、') || '未标注'}${categories ? `；错因倾向：${categories}` : ''}`
  })
  const links: AiLink[] = []
  for (const finding of report.findings.slice(0, 4)) {
    const section = sectionLinks(params.universityId, finding.sectionId)
    if (section) links.push({ url: section.cardsUrl, label: `复习：${finding.sectionTitle}` })
  }
  links.push({ url: `/knowledge-graph?uni=${encodeURIComponent(params.universityId)}`, label: '在知识图谱中查看掌握度' })
  return {
    kind: 'paper-analysis',
    resourceId: `diagnosis:${params.sessionId}`,
    title: trim(`快速诊断报告 · ${new Date(report.createdAt).toLocaleString('zh-CN')} · ${report.total} 题`, 120),
    textbook: at.textbook,
    chapter: '',
    sectionTitle: '快速知识诊断',
    stem: trim([
      `诊断共 ${report.total} 题，答对 ${report.correct} 题，正确率 ${report.accuracy}%。`,
      `证据等级：${report.evidenceLevel === 'sufficient' ? '证据较充分' : '初步诊断'}。${report.evidenceNote}`,
      '分小节结果：',
      ...lines,
    ].join('\n'), STEM_LIMIT),
    concepts: [...new Set(report.findings.flatMap((finding) => finding.conceptTitles))].slice(0, 12),
    links: links.slice(0, 6),
    userAnswer: trim(lines.join('\n'), 4000),
    correctAnswer: '',
    explanation: '',
    includeAnswer: false,
    allowPersonalData: false,
  }
}

/** 个性化学习路径：把推荐依据与薄弱环节交给 AI 导师，不带任何掌握结论。 */
export function learningPathReference(
  universityId: string,
  recommendations: readonly {
    title: string
    basis: 'evidence' | 'inference'
    basisNote: string
    why: string
    weakLink: string
    relation: string
    probability: number | null
    accuracy: number | null
    evidenceCount: number
  }[],
): AiReference {
  const at = locate(universityId)
  const lines = recommendations.map((item, index) => [
    `${index + 1}. ${item.title}`,
    `   依据：${item.basis === 'evidence' ? '作答证据' : '先修关系推断'}（${item.basisNote}）`,
    `   薄弱环节：${item.weakLink}`,
    `   后续关系：${item.relation}`,
  ].join('\n'))
  return {
    kind: 'paper-analysis',
    resourceId: `learning-path:${universityId}`,
    title: trim(`推荐学习路径 · ${universityId}`, 120),
    textbook: at.textbook,
    chapter: '',
    sectionTitle: '个性化学习路径',
    stem: trim(`推荐 ${recommendations.length} 个学习节点：\n\n${lines.join('\n\n')}`, STEM_LIMIT),
    concepts: recommendations.map((item) => item.title).slice(0, 12),
    links: [{ url: `/knowledge-graph?uni=${encodeURIComponent(universityId)}`, label: '在知识图谱中查看' }],
    userAnswer: trim(lines.join('\n'), 4000),
    correctAnswer: '',
    explanation: '',
    includeAnswer: false,
    allowPersonalData: false,
  }
}

export function formulaReference(topic: FormulaTopic, group: FormulaGroup): AiReference {
  return {
    kind: 'formula',
    resourceId: group.id,
    title: trim(`${group.num} ${group.title}`, 120),
    textbook: '公式速查手册',
    sectionTitle: topic.title,
    stem: trim([group.brief, ...(group.notes ?? []), ...(group.tips ?? [])].filter(Boolean).join('\n\n'), STEM_LIMIT),
    formulas: (group.formulas ?? []).map((f) => trim(f, 400)).filter(Boolean).slice(0, 24),
    concepts: [topic.title, group.title],
    links: [{ url: `/formula-reference#${encodeURIComponent(group.id)}`, label: '在公式速查中查看' }],
    includeAnswer: false,
    allowPersonalData: false,
  }
}

export function graphReference(node: KnowledgeGraphNode, content?: GraphNodeContent): AiReference {
  const card = content?.card
  const body = [
    node.subtitle ? `定位：${node.subtitle}` : '',
    node.summary ? `简介：${node.summary}` : '',
    card ? `对应卡片《${card.title}》：\n${[card.brief, ...card.body].join('\n\n')}` : '',
  ].filter(Boolean).join('\n\n')
  return {
    kind: 'graph-node',
    resourceId: node.id,
    title: trim(node.title, 120),
    textbook: getUniversity(node.universityId)?.shortName ?? '',
    sectionId: node.sectionId ?? '',
    sectionTitle: content?.section ? `${content.section.number} ${content.section.title}` : node.kind,
    stem: trim(body || node.title, STEM_LIMIT),
    formulas: [node.formula, ...(card?.formulas ?? [])].filter((f): f is string => !!f).map((f) => trim(f, 400)).slice(0, 12),
    concepts: [node.title, ...node.quizTopics],
    links: [
      ...siteLinks(node.universityId, node.sectionId),
      { url: `/knowledge-graph?uni=${encodeURIComponent(node.universityId)}&node=${encodeURIComponent(node.id)}`, label: '在知识图谱中查看' },
    ].slice(0, 6),
    includeAnswer: false,
    allowPersonalData: false,
  }
}

export interface QuickPrompt {
  label: string
  prompt: string
  /** 点击该快捷指令时同步切换的教学模式 */
  mode?: TeachingMode
}

const CARD_PROMPTS: QuickPrompt[] = [
  { label: '详细解释这个知识点', prompt: '请详细解释这个知识点：先说它在解决什么问题，再给定义、成立条件和记号约定。', mode: 'explain' },
  { label: '更简单的方式讲解', prompt: '请用更简单的方式（直觉类比 + 一个小例子）重新讲解这个知识点，假设我刚开始学。', mode: 'explain' },
  { label: '这个定理为什么成立？', prompt: '这个定理为什么成立？请给出直观理由和证明思路的关键步骤，不要只复述结论。', mode: 'explain' },
  { label: '有哪些常见易错点？', prompt: '围绕这个知识点，列出常见的易错点与混淆概念，并说明每个错误为什么会发生。', mode: 'explain' },
  { label: '给我一个典型例子', prompt: '请给我一个典型小例子并逐步解答，最后指出考查的是哪个知识点。', mode: 'explain' },
]

const PROBLEM_PROMPTS: QuickPrompt[] = [
  { label: '详细解答', prompt: '请给出这道题的详细解答，逐步推导并标注每一步使用的定理或公式。', mode: 'solve' },
  { label: '给我一点提示', prompt: '先不要给出答案，只给我下一步的思路提示和需要复习的知识点。', mode: 'heuristic' },
  { label: '解释所用知识点', prompt: '这道题考查了哪些知识点？请分别解释它们在本題中的作用。', mode: 'explain' },
  { label: '还有其他解法吗？', prompt: '除了常规解法，这道题还有其他解法吗？请比较不同方法的适用条件与计算量。', mode: 'solve' },
  { label: '为什么这个选项不正确？', prompt: '请逐项说明每个选项为什么正确或不正确，指出干扰项设计的错误概念。', mode: 'solve' },
]

const WRONG_PROMPTS: QuickPrompt[] = [
  { label: '分析我的错误原因', prompt: '请结合我在这一题的作答，分析错误的根本原因（概念、公式还是计算），并给出纠正方法。', mode: 'wrong-analysis' },
  { label: '我在哪一步出错了？', prompt: '请按解题步骤定位我第一次出错的地方，说明该步的正确写法。', mode: 'wrong-analysis' },
  { label: '帮我复习相关知识', prompt: '请给出这道错题对应知识点的复习顺序、重点与自查问题。', mode: 'review' },
  { label: '生成一道类似的题目', prompt: '请围绕同样的知识点与错因，新出 2 道难度递进的题目，题干要自洽，并说明考查点。', mode: 'drill' },
]

export function promptsFor(kind: ReferenceKind): QuickPrompt[] {
  if (kind === 'wrong-question') return WRONG_PROMPTS
  if (kind === 'knowledge-card' || kind === 'formula' || kind === 'graph-node' || kind === 'paper-analysis') return CARD_PROMPTS
  return PROBLEM_PROMPTS
}

/** 短问句：不要求用户重述题目，直接展开成指向引用资源的明确指令。 */
const SHORT_PHRASES: { pattern: RegExp; build: (label: string) => string }[] = [
  { pattern: /^(为什么|为何|为啥|为什么错|为什么不对)[？?!！。~\s]*$/, build: (l) => `为什么${l}是这样？请解释依据。` },
  { pattern: /^(什么意思|啥意思|看不懂|没看懂|不理解)[？?!！。~\s]*$/, build: (l) => `${l}是什么意思？请用更直观的方式重新讲一遍。` },
  { pattern: /^(怎么做|怎么办|如何下手|不会做|没思路)[？?!！。~\s]*$/, build: (l) => `${l}应该怎么做？请给出手的第一步思路提示。` },
  { pattern: /^(解释一下第?[二2]步|第二步|第二部|看不懂第二步)[？?!！。~\s]*$/, build: (l) => `请解释${l}中第二步的依据与变形细节。` },
  { pattern: /^(答案是什么|直接给答案|答案)[？?!！。~\s]*$/, build: (l) => `请给出${l}的最终答案并简要说明推导。` },
  { pattern: /^(再讲讲|继续|多说点|详细点)[？?!！。~\s]*$/, build: (l) => `请围绕${l}再详细展开说明。` },
]

export function resolveShortPhrase(text: string, reference: AiReference | null): string {
  const content = text.trim()
  if (!reference || content.length > 12) return content
  const label = reference.title || `这个${reference.kind === 'knowledge-card' ? '知识点' : '资源'}`
  const hit = SHORT_PHRASES.find((item) => item.pattern.test(content))
  return hit ? hit.build(label) : content
}

export function referenceFromExerciseId(exerciseId: string, universityId: string): AiReference | null {
  const ex = exerciseById(exerciseId)
  return ex ? exerciseReference(universityId, ex) : null
}
