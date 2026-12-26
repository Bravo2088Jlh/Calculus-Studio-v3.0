import { isOpenQuestion, questionBaseId } from './questionGenerator'
import type { QuizAttempt, QuizQuestion } from './types'

export interface LearningAttempt {
  question_id: string
  template_id: string
  chapter_id: number
  knowledge_point_id: string
  difficulty: string
  selected_answer: string
  correct_answer: string
  is_correct: boolean
  is_first_attempt: boolean
  response_time: number | null
  timestamp: number
}
export function learningAttempts(attempts: QuizAttempt[], bank: readonly QuizQuestion[]): LearningAttempt[] {
  const byId=new Map(bank.map(q=>[q.id,q]))
  const seen=new Set<string>()
  return [...attempts].sort((a,b)=>a.submittedAt-b.submittedAt).flatMap(attempt=>attempt.answers.flatMap(answer=>{
    const q=byId.get(answer.questionId)
    // An omitted answer has no valid response and cannot unlock analysis.
    // Open questions are self-assessed after submission, so they never feed objective mastery.
    if (!q || answer.answer===null || isOpenQuestion(q)) return []
    const identity=questionBaseId(q.id)
    const first=!seen.has(identity)
    seen.add(identity)
    return [{
      question_id:q.id,template_id:q.templateId??'legacy:'+q.id,chapter_id:q.chapter,
      knowledge_point_id:q.chapter===3 && ['凹凸性','拐点'].includes(q.topic)?'凹凸性与拐点':q.topic,
      difficulty:q.difficulty,selected_answer:answer.answer,
      correct_answer:q.kind==='choice'||q.kind==='truefalse'?q.answer:'开放题·自评',
      is_correct:answer.correct,
      is_first_attempt:first,response_time:answer.responseTime??null,timestamp:attempt.submittedAt,
    }]
  }))
}
export function calculateMastery(records: LearningAttempt[], minimumSamples = 10) {
  const first=records.filter(r=>r.is_first_attempt).sort((a,b)=>a.timestamp-b.timestamp)
  const total=first.length, correct=first.filter(r=>r.is_correct).length
  const rate=(rows: LearningAttempt[])=>rows.length?rows.filter(r=>r.is_correct).length/rows.length:0
  const recent=first.slice(-10)
  const weighted=recent.reduce((s,r,i)=>s+(r.is_correct?i+1:0),0)/(recent.length*(recent.length+1)/2||1)
  // The trend term rewards recent performance without penalizing an improving student.
  const trend=Math.max(0,Math.min(1,rate(recent)+(rate(recent)-rate(first.slice(-20,-10)))/2))
  const batches=Array.from({length:Math.ceil(total/5)},(_,i)=>rate(first.slice(i*5,i*5+5)))
  const mean=batches.reduce((s,x)=>s+x,0)/(batches.length||1)
  const stability=Math.max(0,mean-Math.sqrt(batches.reduce((s,x)=>s+(x-mean)**2,0)/(batches.length||1)))
  const score=total>=minimumSamples?Math.round(100*(.4*rate(first)+.3*weighted+.2*(total<=minimumSamples?rate(recent):trend)+.1*stability)):null
  return {total,correct,wrong:total-correct,accuracy:total?Math.round(100*correct/total):0,score,
    declining:total>=20&&rate(recent)<rate(first.slice(-20,-10))-.2,
    status:score===null?'数据积累中':score>=80?'掌握较好':score>=60?'需要加强':'掌握薄弱'}
}
