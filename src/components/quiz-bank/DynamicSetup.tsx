import { useState } from 'react'
import { QUESTION_TEMPLATES } from '@/quiz/questionTemplates'
import { OPEN_TEMPLATES } from '@/quiz/openTemplates'
import { QUIZ_CHAPTERS } from '@/data/quiz-bank/chapters'
import type { QuizDraft, QuizPaperConfig } from '@/quiz/types'
import { Button } from '@/components/ui/Button'
import { FilterSelect } from '@/components/ui/FilterSelect'
import { useEntryState } from '@/utils/pageHistory'
import { useApp } from '@/context/AppContext'
import { orderedUniversities } from '@/data/universities'

export function DynamicSetup({draft,error,onStart,onResume,initialMode,initialConfig,hasWeakTopics}: {
  draft?:QuizDraft; error?:string; initialMode?:string; initialConfig?:Partial<QuizPaperConfig>
  hasWeakTopics: (config: QuizPaperConfig) => boolean
  onStart:(config:QuizPaperConfig, availableOnly?: boolean)=>number
  onResume:(draft:QuizDraft)=>void
}) {
  const { prefs } = useApp()
  const [config,setConfig]=useEntryState<QuizPaperConfig>('quiz-config',{
    chapters:[1,2,3,4],kind:'choice',count:10,difficulty:'mixed',shuffleQuestions:true,shuffleOptions:true,
    mode:initialMode==='weak'?'weak':'random',textbook:prefs.defaultUniversity ?? 'dlut',topic:'',
    ...initialConfig,
  })
  const [remaining,setRemaining]=useState<number | null>(null)
  const change=(patch:Partial<QuizPaperConfig>)=>{
    setRemaining(null)
    setConfig(c=>({...c,...patch}))
  }
  const topics=[...new Set([
    ...QUESTION_TEMPLATES.filter(t=>config.chapters.includes(t.chapter)&&
      (config.difficulty==='mixed'||t.difficulty===config.difficulty)).map(t=>t.topic),
    ...OPEN_TEMPLATES.filter(t=>config.chapters.includes(t.chapter)&&
      (config.kind==='mixed'||config.kind==='open'||t.kind===config.kind)&&
      (config.difficulty==='mixed'||t.difficulty===config.difficulty)).map(t=>t.topic),
  ])]
  return <section className="cs-card space-y-4 p-4 sm:p-5">
    {draft&&<div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-accent-50 p-3">
      <span>有一份未完成试卷 · 已答 {Object.keys(draft.answers).length}/{draft.paper.items.length}</span>
      <Button onClick={()=>onResume(draft)}>继续作答</Button>
    </div>}
    <div className="grid gap-4 sm:grid-cols-2">
      <FilterSelect label="练习模式" value={config.mode??'random'} onChange={v=>change({mode:v as QuizPaperConfig['mode']})}
        options={[{value:'free',label:'自由练习'},{value:'random',label:'随机组卷'},{value:'weak',label:'薄弱点专项练习'},{value:'adaptive',label:'自适应组卷'},{value:'review',label:'复习已答题'}]} />
      <FilterSelect label="教材体系" value={config.textbook??'dlut'} onChange={v=>change({textbook:v})}
        options={orderedUniversities(prefs.defaultUniversity).map(u=>({value:u.id,label:u.shortName+'版'}))} />
    </div>
    <p className="text-sm text-ink-mute">按章节和知识点练习期末、考研与竞赛题型的原创变式。各教材共用这套命题模板。</p>
    {config.mode==='weak'&&<p className="text-sm text-ink-mute">{hasWeakTopics(config)
      ?'当前筛选范围内优先使用已识别的薄弱知识点。'
      :'当前筛选范围内若没有已识别的薄弱点，将优先诊断样本不足的知识点。'}</p>}
    {config.mode==='review'&&<p className="text-sm text-ink-mute">从已提交且已作答的题目中组卷。复习成绩单独记录，首次作答统计保持原值。</p>}
    <fieldset className="flex flex-wrap gap-3">
      <legend className="mb-2 text-sm font-medium">章节范围</legend>
      {QUIZ_CHAPTERS.map(ch=><label key={ch.id} className="flex items-center gap-2 rounded-lg border border-line px-3 py-2">
        <input type="checkbox" checked={config.chapters.includes(ch.id)} onChange={e=>change({
          chapters:e.target.checked?[...config.chapters,ch.id]:config.chapters.filter(id=>id!==ch.id),topic:'',
        })}/>{ch.title}
      </label>)}
    </fieldset>
    <div className="grid gap-4 sm:grid-cols-3">
      <FilterSelect label="题型" value={config.kind} onChange={v=>change({kind:v as QuizPaperConfig['kind']})}
        options={[{value:'choice',label:'单项选择题'},{value:'truefalse',label:'判断题'},{value:'solution',label:'解答题'},
          {value:'proof',label:'证明题'},{value:'mixed',label:'混合题型'}]} />
      <FilterSelect label="知识点" value={config.topic??''} onChange={v=>change({topic:v})}
        options={[{value:'',label:'全部已验证知识点'},...topics.map(t=>({value:t,label:t}))]} />
      <FilterSelect label="难度" value={config.difficulty} onChange={v=>{
        const available=QUESTION_TEMPLATES.some(t=>t.topic===config.topic&&config.chapters.includes(t.chapter)&&
          (v==='mixed'||t.difficulty===v))||OPEN_TEMPLATES.some(t=>t.topic===config.topic&&
          config.chapters.includes(t.chapter)&&(v==='mixed'||t.difficulty===v))
        change({difficulty:v as QuizPaperConfig['difficulty'],topic:available?config.topic:''})
      }}
        options={[{value:'mixed',label:'混合难度'},{value:'basic',label:'基础'},{value:'intermediate',label:'进阶'},
          {value:'advanced',label:'提升'},{value:'exam',label:'考研'}]} />
      <FilterSelect label="本次题量" value={String(config.count)} onChange={v=>change({count:Number(v)})}
        options={[5,10,20,30,50].map(n=>({value:String(n),label:n+' 题'}))} />
    </div>
    <div className="flex flex-wrap gap-5 text-sm text-ink-mute">
      <label className="flex items-center gap-2"><input type="checkbox" checked={config.shuffleQuestions}
        onChange={e=>change({shuffleQuestions:e.target.checked})}/>打乱题目顺序</label>
      <label className="flex items-center gap-2"><input type="checkbox" checked={config.shuffleOptions}
        onChange={e=>change({shuffleOptions:e.target.checked})}/>打乱选项顺序</label>
    </div>
    <p className="text-sm leading-relaxed text-ink-mute">每章及每个知识点完成 10 道不同题目的首次有效作答后，解锁掌握度分析。</p>
    {error&&<p role="alert" className="rounded-lg bg-warning-soft p-3 text-warning">{error}</p>}
    {remaining!==null&&remaining<config.count&&<p role="alert" className="rounded-lg bg-warning-soft p-3 text-warning">
      {remaining>0?`当前条件可用 ${remaining} 道题，可按实际题量开始或调整筛选。`:'当前条件下没有可用题目，请调整筛选或切换练习模式。'}
    </p>}
    <div className="flex flex-wrap gap-2">
      <Button disabled={!config.chapters.length} onClick={()=>setRemaining(onStart(config))}>生成练习</Button>
      {remaining!==null&&remaining>0&&remaining<config.count&&
        <Button variant="secondary" onClick={()=>setRemaining(onStart(config,true))}>练习现有 {remaining} 道题</Button>}
    </div>
  </section>
}
