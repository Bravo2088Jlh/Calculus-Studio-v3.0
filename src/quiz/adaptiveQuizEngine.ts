import { QUESTION_TEMPLATES } from './questionTemplates'
import type { ExamTemplate } from './examTemplateSupport'
import { OPEN_TEMPLATES, type OpenTemplate } from './openTemplates'
import { baseStem, generateFromTemplate, generateOpenFromTemplate, questionBaseId } from './questionGenerator'
import { calculateMastery, learningAttempts } from './masteryCalculator'
import type { QuizAttempt, QuizDifficulty, QuizDraft, QuizKind, QuizPaperConfig, QuizQuestion } from './types'

type PoolEntry = {
  key: string
  chapter: number
  topic: string
  difficulty: QuizDifficulty
  structure: string
  template?: ExamTemplate
  open?: OpenTemplate
}

function poolEntries(config: QuizPaperConfig): PoolEntry[] {
  const chapterMatch = (chapter: number) => config.chapters.includes(chapter as QuizPaperConfig['chapters'][number])
  const topicMatch = (topic: string) => !config.topic || topic === config.topic
  const difficultyMatch = (difficulty: QuizDifficulty) => config.difficulty === 'mixed' || config.difficulty === difficulty
  const entries: PoolEntry[] = []
  if (config.kind !== 'open' && config.kind !== 'solution' && config.kind !== 'proof') {
    for (const template of QUESTION_TEMPLATES) {
      if (!chapterMatch(template.chapter) || !topicMatch(template.topic) || !difficultyMatch(template.difficulty)) continue
      entries.push({ key: 'd:' + template.id, chapter: template.chapter, topic: template.topic,
        difficulty: template.difficulty, structure: template.structure, template })
    }
  }
  if (config.kind !== 'choice' && config.kind !== 'truefalse') {
    for (const template of OPEN_TEMPLATES) {
      if (!chapterMatch(template.chapter) || !topicMatch(template.topic) || !difficultyMatch(template.difficulty)) continue
      if ((config.kind === 'solution' || config.kind === 'proof') && config.kind !== template.kind) continue
      entries.push({ key: 'o:' + template.id, chapter: template.chapter, topic: template.topic,
        difficulty: template.difficulty, structure: template.structure, open: template })
    }
  }
  return entries
}

export function generateAdaptiveQuestions(config: QuizPaperConfig, attempts: QuizAttempt[],
  bank: readonly QuizQuestion[], random = Math.random, drafts: readonly QuizDraft[] = []): QuizQuestion[] {
  const records=learningAttempts(attempts,bank)
  const base=poolEntries({ ...config, topic: config.topic ?? '', kind: config.kind })
  let groups=[...new Map(base.map(entry=>[entry.chapter+':'+entry.topic,entry])).values()].map(({chapter,topic})=>{
    const stat=calculateMastery(records.filter(r=>r.chapter_id===chapter&&r.knowledge_point_id===topic))
    return {chapter,topic,stat}
  })
  const unlockedChapters = new Set<number>(config.chapters.filter(id=>calculateMastery(records.filter(r=>r.chapter_id===id)).score!==null))
  const adaptive=config.mode==='adaptive'||config.mode==='weak'
  const unlocked=groups.filter(g=>g.stat.score!==null&&unlockedChapters.has(g.chapter))
  if (config.mode==='weak') {
    const weak=unlocked.filter(g=>g.stat.score!<80)
    const diagnostic=groups.filter(g=>g.stat.score===null)
    groups=weak.length?weak:diagnostic.length?diagnostic:unlocked
  }
  const eligible=base.filter(entry=>groups.some(g=>g.chapter===entry.chapter&&g.topic===entry.topic))
  const scored=unlocked.filter(g=>groups.includes(g))
  const categories=[
    {weight:.5,items:scored.filter(g=>g.stat.score!<60)},
    {weight:.3,items:scored.filter(g=>g.stat.score!>=60&&g.stat.score!<80)},
    {weight:.2,items:scored.filter(g=>g.stat.score!>=80)},
  ].filter(g=>g.items.length)
  const selected: QuizQuestion[]=[]
  if (config.mode==='review') {
    const answered=new Set(records.map(record=>record.question_id))
    const candidates=bank.filter(q=>answered.has(q.id)&&config.chapters.includes(q.chapter)&&
      (!config.topic||config.topic===q.topic)&&(config.kind==='mixed'||
        (config.kind==='open'?q.kind==='solution'||q.kind==='proof':config.kind===q.kind))&&
      (config.difficulty==='mixed'||config.difficulty===q.difficulty))
    const used = new Set<string>()
    return candidates.map(q=>({q,priority:random()})).sort((a,b)=>a.priority-b.priority)
      .filter(({q})=>{
        const id=questionBaseId(q.id)
        if (used.has(id)) return false
        used.add(id)
        return true
      }).slice(0,config.count).map(({q})=>q)
  }
  const papers = [...attempts, ...drafts.map(draft=>draft.paper)]
  const reserved = new Set(papers.flatMap(paper=>paper.items.map(item=>questionBaseId(item.questionId))))
  const used = bank.filter(q=>reserved.has(questionBaseId(q.id)))
  const seen=new Set(used.map(q=>questionBaseId(q.id)))
  const seenStems = new Set(used.filter(q=>q.structure).map(baseStem))
  const pick=<T,>(xs:T[])=>xs[Math.floor(random()*xs.length)]
  const chapters=config.chapters.filter(chapter=>groups.some(g=>g.chapter===chapter))
  const unexploredChapters=config.chapters.filter(chapter=>groups.some(g=>g.chapter===chapter&&
    (g.stat.score===null||!unlockedChapters.has(chapter))))
  const explored = new Map<number,number>()
  const usage = new Map<string,number>()
  const topicDraws = new Map<string,number>()
  const exhausted = new Set<string>()
  const isAdaptive = adaptive && categories.length>0
  const openAvailable = eligible.some(entry=>entry.open)
  while (selected.length<config.count && exhausted.size<eligible.length) {
    const chapter=chapters[selected.length%chapters.length]
    const chapterTopics=groups.filter(g=>g.chapter===chapter)
    let group=chapterTopics[Math.floor(selected.length/chapters.length)%chapterTopics.length]
    if(adaptive&&categories.length){
      const unknown=groups.filter(g=>g.stat.score===null||!unlockedChapters.has(g.chapter))
      if(unknown.length&&selected.length%5===0) {
        const explorationChapter=unexploredChapters.reduce((least,ch)=>
          (explored.get(ch)??0)<=(explored.get(least)??0)?ch:least)
        group=pick(unknown.filter(g=>g.chapter===explorationChapter))
        explored.set(explorationChapter,(explored.get(explorationChapter)??0)+1)
      }
      else {
        const sum=categories.reduce((s,c)=>s+c.weight,0)
        let r=random()*sum
        const category=categories.find(c=>(r-=c.weight)<0)??categories[categories.length-1]
        group=pick(category.items)
      }
    }
    const learningDifficulty=adaptive?['basic','intermediate'] as const:['basic','intermediate','advanced','exam'] as const
    let difficulty:QuizDifficulty=config.difficulty==='mixed'
      ?learningDifficulty[Math.floor(random()*learningDifficulty.length)]:config.difficulty
    if(adaptive&&config.difficulty==='mixed'&&group.stat.score!==null&&unlockedChapters.has(group.chapter)){
      const turn=topicDraws.get(group.topic)??0
      const minority=Math.floor((turn+1)*(group.stat.score<60?.2:.3))>Math.floor(turn*(group.stat.score<60?.2:.3))
      difficulty=minority?'intermediate':group.stat.score>=80?'advanced':'basic'
    }
    const kind:QuizKind|'open'=config.kind==='mixed'?(openAvailable&&random()<.2
      ?'open':random()<.5?'choice':'truefalse'):
      config.kind==='solution'||config.kind==='proof'||config.kind==='open'?'open':config.kind
    const candidates=eligible.filter(entry=>entry.key.startsWith('o:')=== (kind==='open') &&
      !exhausted.has(entry.key)).map(entry=>({
      entry, priority:(entry.chapter!==group.chapter?1000:0)+(entry.topic!==group.topic?100:0)
        +(entry.difficulty!==difficulty?(isAdaptive?50:2):0)+3*(usage.get(entry.key)??0)+random(),
    })).sort((a,b)=>a.priority-b.priority)
    if (!candidates.length&&config.kind==='mixed') {
      candidates.push(...eligible.filter(entry=>!exhausted.has(entry.key))
        .map(entry=>({entry, priority:(entry.chapter!==group.chapter?1000:0)+(entry.topic!==group.topic?100:0)
          +(entry.difficulty!==difficulty?(isAdaptive?50:2):0)+3*(usage.get(entry.key)??0)+random()}))
        .sort((a,b)=>a.priority-b.priority))
    }
    if (!candidates.length) break
    // Cold-start adaptive papers use basic/intermediate while those variants are available.
    const lowDifficulty = adaptive && config.difficulty==='mixed' && group.stat.score===null && kind!=='open' &&
      candidates.some(({entry})=>entry.chapter===group.chapter&&entry.difficulty!=='advanced'&&entry.difficulty!=='exam')
    if (lowDifficulty) candidates.sort((a,b)=>
      Number(a.entry.difficulty==='advanced'||a.entry.difficulty==='exam')-Number(b.entry.difficulty==='advanced'||b.entry.difficulty==='exam'))
    for (const {entry} of candidates) {
      const q=entry.open
        ? generateOpenFromTemplate(entry.open,new Set(seen),config.textbook??'dlut',random)
        : generateFromTemplate(entry.template!,seen,config.textbook??'dlut',random,
          (kind==='open'?'choice':kind) as QuizKind,seenStems)
      if (!q) {
        exhausted.add(entry.key)
        continue
      }
      seen.add(questionBaseId(q.id))
      seenStems.add(baseStem(q))
      usage.set(entry.key,(usage.get(entry.key)??0)+1)
      topicDraws.set(group.topic,(topicDraws.get(group.topic)??0)+1)
      selected.push(q)
      break
    }
  }
  return selected
}

export function hasWeakQuizTopics(config: QuizPaperConfig, attempts: QuizAttempt[], bank: readonly QuizQuestion[]) {
  const records = learningAttempts(attempts, bank)
  return poolEntries({ ...config, topic: config.topic ?? '' }).some(({ chapter, topic }) => {
    const score = calculateMastery(records.filter(row => row.chapter_id === chapter && row.knowledge_point_id === topic)).score
    return score !== null && score < 80
  })
}
