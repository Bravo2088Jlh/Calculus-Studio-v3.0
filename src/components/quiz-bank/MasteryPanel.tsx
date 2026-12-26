import { QUIZ_QUESTIONS } from '@/data/quiz-bank'
import { QUIZ_CHAPTERS } from '@/data/quiz-bank/chapters'
import { calculateMastery, learningAttempts } from '@/quiz/masteryCalculator'
import { useQuizBank } from '@/services/quizBank'
import { Button } from '@/components/ui/Button'

export function MasteryPanel() {
  const state=useQuizBank()
  const records=learningAttempts(state.attempts,QUIZ_QUESTIONS)
  const overall=calculateMastery(records)
  const chapters=QUIZ_CHAPTERS.map(ch=>({...ch,stat:calculateMastery(records.filter(r=>r.chapter_id===ch.id))}))
  const topics=[...new Set(records.map(r=>r.chapter_id+':'+r.knowledge_point_id))].map(key=>{
    const rows=records.filter(r=>r.chapter_id+':'+r.knowledge_point_id===key)
    return {key,name:rows[0].knowledge_point_id,chapter:rows[0].chapter_id,stat:calculateMastery(rows)}
  }).filter(t=>t.stat.score!==null&&chapters.find(ch=>ch.id===t.chapter)?.stat.score!==null)
    .sort((a,b)=>a.stat.score!-b.stat.score!).slice(0,3)
  const color=(score:number|null)=>score===null?'text-ink-mute':score>=80?'text-success':score>=60?'text-warning':'text-danger'
  return <section className="cs-card space-y-4 p-4 sm:p-5" aria-label="我的知识掌握情况">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-lg font-semibold text-ink">我的知识掌握情况</h2>
      <div className="flex flex-wrap gap-2">
        <Button to="/randomized-quiz?mode=weak" variant="secondary" size="sm">根据我的薄弱点生成试卷</Button>
        <Button to="/knowledge-graph" variant="secondary" size="sm">查看知识图谱</Button>
      </div>
    </div>
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {[['累计有效答题',overall.total],['首次答错题数',overall.wrong],
        ['首次作答正确率',overall.total?overall.accuracy+'%':'—'],['已解锁章节',chapters.filter(ch=>ch.stat.score!==null).length+'/4']].map(([label,value])=>
        <div key={label} className="rounded-lg bg-paper-sunken p-3"><p className="text-[13px] text-ink-mute">{label}</p><p className="mt-1 text-xl font-semibold">{value}</p></div>)}
    </div>
    <div className="grid gap-3 sm:grid-cols-2">
      {chapters.map(ch=><article key={ch.id} className="rounded-lg border border-line p-3.5">
        <h3 className="font-semibold">{ch.shortTitle} · {ch.title}</h3>
        <p className="mt-2 text-sm text-ink-mute">有效答题 {ch.stat.total} · 错题 {ch.stat.wrong} · 首次正确率 {ch.stat.total?ch.stat.accuracy+'%':'—'}</p>
        <p className={'mt-2 font-medium '+color(ch.stat.score)}>{ch.stat.status}{ch.stat.score!==null?' · '+ch.stat.score+'%':''}</p>
        {ch.stat.score===null?<p className="mt-1 text-sm text-ink-mute">已完成 {ch.stat.total}/10 道，还需 {10-ch.stat.total} 道有效题目</p>:
          ch.stat.declining&&<p className="mt-1 text-sm text-ink-mute">近期正确率下降</p>}
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-paper-sunken" role="progressbar"
          aria-label={ch.title+(ch.stat.score===null?'数据积累进度':'掌握度')} aria-valuenow={ch.stat.score??ch.stat.total*10} aria-valuemin={0} aria-valuemax={100}>
          <div className={'h-full rounded-full '+(ch.stat.score===null?'bg-line-strong':ch.stat.score>=80?'bg-success':ch.stat.score>=60?'bg-warning':'bg-danger')}
            style={{width:(ch.stat.score??ch.stat.total*10)+'%'}}/>
        </div>
      </article>)}
    </div>
    <div>
      <h3 className="font-semibold">最需要加强的知识点</h3>
      {topics.length?topics.map(t=><p key={t.key} className={'mt-2 text-sm '+color(t.stat.score)}>
        第{t.chapter}章 · {t.name} · 有效题 {t.stat.total} · 错题 {t.stat.wrong} · 正确率 {t.stat.accuracy}% · 掌握度 {t.stat.score}%
      </p>):<p className="mt-2 text-sm text-ink-mute">继续练习，知识点达到 10 道有效题目后会显示分析结果。</p>}
    </div>
    <details className="text-xs leading-relaxed text-ink-mute">
      <summary className="cs-focus cursor-pointer list-none rounded text-ink-faint hover:text-ink-mute">统计口径说明</summary>
      <p className="mt-1.5">统计来自随机化题库的历次试卷，重复作答仅用于复习记录。掌握度综合首次正确率、近期加权表现、趋势与不同题目上的稳定性。</p>
    </details>
  </section>
}
