import test from 'node:test'
import assert from 'node:assert/strict'
import { renderToStaticMarkup } from 'react-dom/server'
import { createElement } from 'react'
import { MemoryRouter } from 'react-router-dom'
import { LEGACY_TEMPLATES, QUESTION_TEMPLATES, TEMPLATE_BY_ID } from '@/quiz/questionTemplates'
import { LEGACY_EXAM_TEMPLATES } from '@/quiz/examTemplates'
import { DOMAIN_SUPERSEDED_IDS } from '@/quiz/examDomainUpgradeTemplates'
import { STRUCTURE_SUPERSEDED_IDS } from '@/quiz/examStructureUpgradeTemplates'
import { baseStem, generateFromTemplate, generateQuestion, generateOpenQuestion, GENERATED_SNAPSHOT_VERSION, restoreGenerated } from '@/quiz/questionGenerator'
import { assertTemplateBaselines, createTemplateRegistry, sha256Hex, stableStringify, templateBaselineHash } from '@/quiz/templateIntegrity'
import { TEMPLATE_BASELINES } from '@/quiz/templateBaselines'
import { LEGACY_OPEN_TEMPLATES, OPEN_TEMPLATE_BY_ID, OPEN_TEMPLATES } from '@/quiz/openTemplates'
import { createHash } from 'node:crypto'
import { assertUniqueVersionIds, assertVersionGraph } from '@/data/exercises/versions'
import { isHandComputable, validateMath, validateParameters } from '@/quiz/questionValidator'
import { calculateMastery, learningAttempts } from '@/quiz/masteryCalculator'
import { generateAdaptiveQuestions } from '@/quiz/adaptiveQuizEngine'
import { correctOptionLabel, generateRandomPaper, generateWrongPaper, gradePaper, isCorrectAnswer, questionForItem } from '@/quiz/paper'
import { QUIZ_QUESTION_BY_ID, QUIZ_QUESTIONS, registerGenerated } from '@/data/quiz-bank'
import type { QuizAttempt, QuizQuestion, QuizPaperConfig } from '@/quiz/types'
import { evalArithmetic, gradeBlank, normalizeAnswer } from '@/components/exercises/grading'
import type { Exercise } from '@/data/exercises/types'
import { COURSES } from '@/data/courses'
import { ALL_EXERCISES, ALL_EXERCISE_VERSIONS, exerciseById, TEXTBOOK_EXERCISE_VERSIONS, universityOfExercise } from '@/data/exercises'
import { CROSS_EXERCISES, CROSS_EXERCISE_VERSIONS, CROSS_PROBLEMS, CROSS_REVIEW_EXERCISE_VERSIONS, VISIBLE_CROSS_PROBLEMS, toExercise } from '@/data/crossProblems'
import { storage } from '@/services/storage'
import { practiceStats, practiceStore } from '@/services/practice'
import { FORMULA_GROUPS } from '@/data/formulaReference'
import { buildIntegralGuide } from '@/services/integralGuide'
import { readFileSync } from 'node:fs'

const memory=new Map<string,string>()
globalThis.localStorage={getItem:k=>memory.get(k)??null,setItem:(k,v)=>{memory.set(k,v)},removeItem:k=>{memory.delete(k)},
  clear:()=>memory.clear(),key:i=>[...memory.keys()][i]??null,get length(){return memory.size}}
let seed=7919
const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const config:QuizPaperConfig={chapters:[1,2,3,4],kind:'choice',count:50,difficulty:'mixed',shuffleQuestions:true,shuffleOptions:true}
function history(questions:QuizQuestion[], correct:number, stamp=1):QuizAttempt {
  const result=generateRandomPaper(questions,{...config,kind:'mixed',count:questions.length,shuffleQuestions:false},random)
  assert(result.ok)
  const wrong=questions.map(q=>q.kind==='choice'?q.options.find(o=>o.id!==q.answer)!.id:q.answer==='true'?'false':'true')
  const answers=Object.fromEntries(questions.map((q,i)=>[q.id,i<correct?q.answer:wrong[i]]))
  return {...gradePaper(result.paper,answers,questions),submittedAt:stamp}
}
test('all course, exercise, cross-problem and formula fragments render with KaTeX', async () => {
  const katex = await import('katex')
  const fragments: { source: string; latex: string; display: boolean }[] = []
  const seen = new WeakSet<object>()
  const visit = (value: unknown, source: string, rawFormula = false) => {
    if (typeof value === 'string') {
      if (rawFormula) fragments.push({ source, latex: value, display: true })
      const parts = value.split('$')
      if (parts.length % 2 === 0) fragments.push({ source, latex: value, display: false })
      for (let i = 1; i < parts.length; i += 2) {
        if (parts[i].trim()) fragments.push({ source, latex: parts[i], display: value.includes('$$') })
      }
      return
    }
    if (Array.isArray(value)) {
      value.forEach((item) => visit(item, source, rawFormula))
      return
    }
    if (!value || typeof value !== 'object') return
    if (seen.has(value)) return
    seen.add(value)
    for (const [key, child] of Object.entries(value)) visit(child, `${source}.${key}`, key === 'formulas')
  }
  visit(Object.values(COURSES), 'courses')
  visit(ALL_EXERCISES, 'exercises')
  visit(CROSS_PROBLEMS, 'crossProblems')
  visit(FORMULA_GROUPS, 'formulaReference')
  assert(fragments.length > 30000)
  const failures: string[] = []
  for (const fragment of fragments) {
    try {
      katex.renderToString(fragment.latex, { displayMode: fragment.display, throwOnError: true, strict: false })
    } catch (error) {
      failures.push(`${fragment.source}: ${fragment.latex} :: ${error instanceof Error ? error.message : String(error)}`)
    }
  }
  assert.deepEqual(failures, [])
  console.log(`${fragments.length} KaTeX fragments rendered successfully`)
})

test('exhaustively validate the four chapters and render every legal parameter combination',async()=>{
  const katex=await import('katex')
  const render = (text:string, strict = false) => {
    const parts = text.split('$')
    for (let i = 1; i < parts.length; i += 2) katex.renderToString(parts[i],{throwOnError:true,strict:strict?'error':false})
  }
  let total=0
  let expectedValid=0
  const rejectedUpgradeCombinations:string[]=[]
  const structures=new Set<string>()
  const topics=new Map<string,number>()
  for(const t of QUESTION_TEMPLATES){
    assert(!structures.has(t.structure),t.structure)
    structures.add(t.structure)
    const key=t.chapter+':'+t.topic
    topics.set(key,(topics.get(key)??0)+1)
    const sets=t.keys.reduce<Record<string,number>[]>((rows,k)=>rows.flatMap(p=>t.domain[k].map(v=>({...p,[k]:v}))),[{}])
    const stems=new Set<string>()
    for (const p of sets) {
      assert(validateParameters(t.id,p))
      const spec=t.build(p)
      if (!validateMath(spec,true)) {
        if (/^(open-)?c112-/.test(t.id)) rejectedUpgradeCombinations.push(`${t.id}:${JSON.stringify(p)}`)
        continue // Legacy degeneracies are excluded by the registered parameter policy.
      }
      expectedValid++
      assert(isHandComputable(spec),t.id+' violates hand-computation limits')
      const q=generateQuestion(t.id,t.difficulty,p)
      assert.equal(q.kind,'choice')
      if(q.kind!=='choice') throw new Error(t.id)
      assert.equal(q.options.filter(o=>o.id===q.answer).length,1)
      assert.equal(new Set(q.options.filter(o=>o.id!==q.answer).map(o=>o.misconception)).size,3)
      for (const text of [q.stem,...q.options.map(o=>o.text),...q.explanation,...q.options.map(o=>o.misconception)]) {
        try { render(text,t.id.startsWith('c112-')) } catch(error) { throw new Error(t.id+': '+text+' :: '+(error instanceof Error ? error.message : String(error)),{cause:error}) }
      }
      stems.add(q.stem)
      total++
    }
    assert(stems.size>=8,t.id+' needs enough distinct valid stems, got '+stems.size)
  }
  assert([...topics.values()].every(count=>count>=4))
  assert.equal(total, expectedValid)
  assert.deepEqual(rejectedUpgradeCombinations, [])
  console.log(QUESTION_TEMPLATES.length+' templates / '+total+' verified parameter combinations')
})
test('independent arithmetic, derivative and primitive reference results',()=>{
  const p={a:3,b:5,c:7,n:4}
  const expected:Record<string,number>={
    'sequence-v1':3/5,'sine-limit-v1':3/5,'important-limit-v1':15,'power-limit-v1':108,
    'definition-v1':47,'chain-v1':12288,'implicit-v1':-1/15,'parametric-v1':17.5,
    'second-derivative-v1':36,'mvt-v1':3.5,'lhopital-v1':.9,'minimum-v1':7,'inflection-v1':5,
    'power-integral-v1':12,'substitution-v1':12288,'rational-integral-v1':3/8,
    'trig-substitution-v1':3/Math.sqrt(26),'parts-v1':3*Math.exp(5),
  }
  for(const t of LEGACY_TEMPLATES) assert(Math.abs(t.build(p).target(1)-expected[t.id])<1e-8,t.id)
  for (const [id, difficulty, params, answer] of [
    ['equiv-coefficient-v2','advanced',{a:3,b:2},'$\\frac{13}{2}$'],
    ['implicit-second-v2','advanced',{a:3,b:2},'$-\\frac{3}{2}$'],
    ['extreme-box-v2','advanced',{a:3,b:2},'$5$'],
    ['int-parts-cycle-v2','advanced',{a:3,b:2},'$\\frac{3}{5}e^x(\\cos(2x)+2\\sin(2x))+C$'],
  ] as const) {
    const q=generateQuestion(id,difficulty,params)
    assert.equal(q.kind==='choice'&&q.options.find(o=>o.id===q.answer)?.text,answer,id)
  }
})
test('a focused paper uses all available structures and separates them in the runner',()=>{
  const focused={...config,chapters:[2] as const,topic:'复合函数求导',count:20}
  const settings={...focused,chapters:[...focused.chapters]}
  const questions=generateAdaptiveQuestions(settings,[],[],random)
  assert.equal(questions.length,20)
  assert.equal(new Set(questions.map(baseStem)).size,questions.length)
  const available=QUESTION_TEMPLATES.filter(t=>t.chapter===2&&t.topic===focused.topic)
  assert.equal(new Set(questions.map(q=>q.structure)).size,available.length)
  const result=generateRandomPaper(questions,settings,random)
  assert(result.ok)
  const byId=new Map(questions.map(q=>[q.id,q.structure]))
  const order=result.paper.items.map(q=>byId.get(q.questionId))
  assert(order.every((s,i)=>i===0||s!==order[i-1]))
})
test('50-question papers remain practical in each chapter and difficulty',()=>{
  for (const chapter of [1,2,3,4] as const) {
    for (const difficulty of ['basic','intermediate','advanced'] as const) {
      const settings={...config,chapters:[chapter],difficulty}
      const questions=generateAdaptiveQuestions(settings,[],[],random)
      assert.equal(questions.length,50,chapter+' '+difficulty)
      const available=QUESTION_TEMPLATES.filter(t=>t.chapter===chapter&&t.difficulty===difficulty)
      assert.equal(new Set(questions.map(q=>q.templateId)).size,available.length)
      assert.equal(new Set(questions.map(baseStem)).size,50)
      assert(questions.every(q=>q.difficulty===difficulty&&q.chapter===chapter))
    }
  }
})
test('generated choice options are permuted deterministically and stay balanced',()=>{
  const counts:Record<string,number>={A:0,B:0,C:0,D:0}
  const answers = new Map<string,string>()
  for(const t of QUESTION_TEMPLATES){
    const sets=t.keys.reduce<Record<string,number>[]>((rows,k)=>rows.flatMap(p=>t.domain[k].map(v=>({...p,[k]:v}))),[{}])
    for(const p of sets){
      let q:QuizQuestion
      try { q=generateQuestion(t.id,t.difficulty,p) } catch { continue }
      if(q.kind!=='choice') throw new Error(t.id)
      counts[q.answer]=(counts[q.answer]??0)+1
      const spec=t.build(p)
      assert.equal(q.options.find(o=>o.id===q.answer)?.text,spec.options[0],t.id+' answer text')
      const again=generateQuestion(t.id,t.difficulty,p)
      assert.equal(again.answer,q.answer,t.id+' deterministic answer')
      assert.deepEqual(again.options.map(o=>o.text),q.options.map(o=>o.text),t.id+' deterministic order')
      answers.set(q.id,q.answer)
    }
  }
  const total=Object.values(counts).reduce((a,b)=>a+b,0)
  for(const letter of ['A','B','C','D']) {
    const share=counts[letter]/total
    assert(share>0.18&&share<0.32,letter+' share '+share.toFixed(3))
  }
  const legacy=generateQuestion('chain-inverse-v2','advanced',{a:2,b:1},'dlut','choice',1)
  assert.equal(legacy.answer,'A')
  assert(!legacy.id.endsWith(':s2'))
  const restored=restoreGenerated({[legacy.id]:legacy})[0]
  assert.equal(restored.answer,'A')
  const modern=generateQuestion('chain-inverse-v2','advanced',{a:2,b:1})
  assert(modern.id.endsWith(':s2'))
  assert.equal(restoreGenerated({[modern.id]:modern})[0].answer,modern.answer)
  console.log('answer letters',JSON.stringify(counts),'of',total)
})
test('template sampling reports exhaustion and counts choice/judgment as the same instance',()=>{
  const template=QUESTION_TEMPLATES.find(t=>t.id==='chain-inverse-v2')!
  const seen=new Set<string>(), stems=new Set<string>()
  for (;;) {
    const q=generateFromTemplate(template,seen,'dlut',random,'truefalse',stems)
    if(!q) break
    seen.add(q.id.replace(/:tf$/,''));stems.add(baseStem(q))
  }
  assert.equal(stems.size,16)
  assert.equal(generateFromTemplate(template,seen,'dlut',random,'choice'),null)
})
test('dynamic true-false and mixed papers remain supported',()=>{
  const qs=generateAdaptiveQuestions({...config,kind:'mixed'},[],[],random)
  assert(qs.some(q=>q.kind==='choice'))
  assert(qs.some(q=>q.kind==='truefalse'))
  for(const q of qs) assert.equal(restoreGenerated({[q.id]:q})[0].answer,q.answer)
})
test('cold-start papers balance chapters before unlocking mastery',()=>{
  const qs=generateAdaptiveQuestions({...config,count:10,mode:'adaptive'},[],[],random)
  const counts=[1,2,3,4].map(ch=>qs.filter(q=>q.chapter===ch).length)
  assert(Math.max(...counts)-Math.min(...counts)<=1)
  assert(qs.every(q=>q.difficulty!=='advanced'))
})
test('9 stays accumulating, tenth unlocks, repeats and blanks never increase count',()=>{
  const q=generateAdaptiveQuestions({...config,count:10,chapters:[1]},[],[],random)
  const first=history(q.slice(0,9),6)
  const nine=calculateMastery(learningAttempts([first],q))
  assert.equal(nine.total,9);assert.equal(nine.score,null);assert.equal(nine.status,'数据积累中')
  const repeat=history(q.slice(0,9),9,2)
  const repeated=calculateMastery(learningAttempts([first,repeat],q))
  assert.equal(repeated.total,9);assert.equal(repeated.wrong,3)
  const tenth=history([q[9]],1,3)
  const ten=calculateMastery(learningAttempts([first,repeat,tenth],q))
  assert.equal(ten.total,10);assert.equal(ten.correct,7);assert.notEqual(ten.score,null)
  tenth.answers[0].answer=null
  assert.equal(calculateMastery(learningAttempts([first,repeat,tenth],q)).total,9)
})
test('adaptive allocation follows unlocked weakness and changes difficulty',()=>{
  const training:QuizQuestion[]=[], attempts:QuizAttempt[]=[]
  for(const [topic,chapter,correct] of [['函数极限',1,0],['复合函数求导',2,10],['分部积分法',4,12]] as const){
    const qs=generateAdaptiveQuestions({...config,chapters:[chapter],topic,count:12},[],[],random)
    training.push(...qs);attempts.push(history(qs,correct))
  }
  const rows=learningAttempts(attempts,training)
  assert.deepEqual([1,2,4].map(ch=>calculateMastery(rows.filter(r=>r.chapter_id===ch)).status),
    ['掌握薄弱','需要加强','掌握较好'])
  const generated=generateAdaptiveQuestions({...config,mode:'adaptive',count:50},attempts,training,random)
  const weak=generated.filter(q=>q.topic==='函数极限')
  const good=generated.filter(q=>q.topic==='分部积分法')
  console.log('adaptive distribution',weak.length,good.map(q=>q.difficulty),generated.filter(q=>q.topic==='复合函数求导').length)
  assert.equal(generated.length,50)
  assert(weak.length>good.length*1.5)
  assert(weak.filter(q=>q.difficulty==='basic').length>weak.length*.5)
  assert(good.filter(q=>q.difficulty==='advanced').length>good.length*.5)
  assert(generated.some(q=>q.chapter===3),'unseen chapter must be explored')
  assert.equal(new Set(generated.map(q=>q.id)).size,generated.length)
})
test('legacy records, dynamic archive, wrong retry, reload and safe rejection',async()=>{
  const {initializeQuizBank,quizBankStore,serializeQuizArchive}=await import('@/services/quizBank')
  assert(QUIZ_QUESTIONS.every(q=>q.templateId))
  const q=generateAdaptiveQuestions({...config,count:10},[],QUIZ_QUESTIONS,random)
  registerGenerated(q)
  const { solverPayloadById } = await import('@/services/solverBridge')
  const checkpointQuestion = generateQuestion('implicit-second-v2','advanced',{a:3,b:2})
  registerGenerated([checkpointQuestion])
  const guided = solverPayloadById(checkpointQuestion.id)
  assert.equal(guided?.statement,checkpointQuestion.stem)
  assert.equal(guided?.checkpoints?.length,2)
  assert(guided?.checkpoints?.every(step=>step.options.filter(option=>option.correct).length===1))
  const result=generateRandomPaper(q,{...config,count:10},random);assert(result.ok)
  quizBankStore.startPaper(result.paper)
  quizBankStore.recordGuidedMistake(q[0].id,'检查条件','只检查右侧')
  assert.equal(quizBankStore.get().attempts.length,0)
  assert.equal(quizBankStore.get().wrong[q[0].id].guidedMistake?.step,'检查条件')
  const draftArchive=serializeQuizArchive(quizBankStore.get())
  quizBankStore.reset()
  await quizBankStore.importArchive(draftArchive)
  assert.equal(quizBankStore.get().wrong[q[0].id].guidedMistake?.answer,'只检查右侧')
  for(let i=0;i<10;i++){const item=result.paper.items[i];const question=q.find(x=>x.id===item.questionId)!;const pick=question.kind==='choice'?question.options.find(o=>o.id!==question.answer)!.id:'false';quizBankStore.goTo(result.paper.id,i);quizBankStore.answer(result.paper.id,item.questionId,pick)}
  const attempt=quizBankStore.submit(result.paper.id);assert(attempt)
  assert.equal(quizBankStore.submit(result.paper.id),null)
  assert.equal(Object.keys(quizBankStore.get().wrong).length,10)
  const archive=serializeQuizArchive(quizBankStore.get())
  assert.equal(restoreGenerated(JSON.parse(archive).data.generated).length,10)
  assert.equal(JSON.parse(archive).question_attempts.length,10)
  assert(memory.get('calculus-studio.randomQuiz.v1'))
  quizBankStore.reset()
  await quizBankStore.importArchive(archive)
  assert.equal(quizBankStore.get().attempts.length,1)
  assert.equal(quizBankStore.get().attempts[0].answers[0].responseTime!==undefined,true)
  const corrupt=JSON.parse(archive)
  const parameters=corrupt.data.generated[q[0].id].parameters
  parameters[Object.keys(parameters)[0]]=10001
  await assert.rejects(()=>quizBankStore.importArchive(JSON.stringify(corrupt)))
  assert.equal(quizBankStore.get().attempts.length,1)
  const old=JSON.parse(readFileSync('src/data/quiz-bank/legacy-questions.json','utf8'))[0] as QuizQuestion
  assert(!QUIZ_QUESTION_BY_ID.has(old.id))
  const oldDynamic=generateQuestion('chain-v1','basic',{a:3,b:5,n:2},'dlut','truefalse')
  registerGenerated([oldDynamic])
  const legacy=history([old,oldDynamic],2)
  const oldPaper=generateRandomPaper([old],{...config,kind:'mixed',count:1},random)
  assert(oldPaper.ok)
  const state={...quizBankStore.get(),attempts:[legacy],
    drafts:{[oldPaper.paper.id]:{paper:oldPaper.paper,answers:{},marked:[],currentIndex:0,updatedAt:1}},
    wrong:{[old.id]:{questionId:old.id,wrongCount:1,reviewCount:0,lastWrongAt:1,lastAnswer:null,mastered:false}},
    generated:{[oldDynamic.id]:oldDynamic}}
  memory.set('calculus-studio.randomQuiz.v1',JSON.stringify(state))
  await initializeQuizBank()
  assert.equal(QUIZ_QUESTIONS.filter(q=>!q.templateId).length,1)
  assert(quizBankStore.get().wrong[old.id])
  assert(quizBankStore.get().drafts[oldPaper.paper.id])
  const retry=generateWrongPaper(QUIZ_QUESTIONS,[old.id],random)
  assert(retry.ok)
  assert.deepEqual(questionForItem(retry.paper.items[0],QUIZ_QUESTIONS),old)
  assert.equal(learningAttempts(quizBankStore.get().attempts,QUIZ_QUESTIONS).length,2)
  const legacyArchive=serializeQuizArchive(quizBankStore.get())
  quizBankStore.reset()
  await quizBankStore.importArchive(legacyArchive)
  assert.equal(quizBankStore.get().attempts[0].total,2)
  const {MasteryPanel}=await import('@/components/quiz-bank/MasteryPanel')
  const html=renderToStaticMarkup(createElement(MemoryRouter,{},createElement(MasteryPanel)))
  assert(html.includes('数据积累中'))
  assert(!html.includes('掌握薄弱'))
})

test('integral guidance identifies methods and preserves definite/indefinite semantics',async()=>{
  const {solverPayloadById}=await import('@/services/solverBridge')
  const cases:[string,string,string][]=[
    ['q-dut-3-1-i12','indefinite','substitution'],
    ['xp-tj-4-3-3','indefinite','parts'],
    ['q-dut-3-1-a7','indefinite','partial'],
    ['xp-dut-3-4-1','definite','limits'],
    ['q-dut-3-2-a2','definite','symmetry'],
    ['xp-tj-5-4-3','definite','improper'],
  ]
  for(const [id,kind,method] of cases){
    const payload=solverPayloadById(id)
    assert(payload,`missing payload ${id}`)
    assert.equal(payload.area,kind,id)
    assert.equal(payload.integralGuide?.kind,kind,id)
    assert.equal(payload.integralGuide?.method.id,method,id)
    assert((payload.integralGuide?.candidates.length??0)>=2,id)
    assert(payload.integralGuide!.checkpoints.every(s=>s.options.filter(o=>o.correct).length===1),id)
  }
  const direct=buildIntegralGuide({area:'indefinite',statement:'$\\int\\frac{1}{1+x^2}\\,dx$',steps:['使用基本积分公式。'],hints:[]})
  assert.equal(direct?.method.id,'direct')
  assert(direct?.candidates.some(item=>item.id==='substitution'))
  const html=readFileSync('public/solver/calculus-solver.html','utf8')
  assert(html.includes('function renderMethodGuide()'))
  assert(html.includes('step-logic'))
  assert(html.includes('payload.integralGuide'))
})

test('corrupt learning storage is quarantined and falls back without throwing',async()=>{
  memory.clear()
  memory.set('calculus-studio.learning.dut',JSON.stringify({studied:[],recent:[{sectionId:7,at:'bad'}]}))
  const {learningStore}=await import('@/services/learning')
  assert.deepEqual(learningStore.get(),{studied:{},recent:[]})
  assert.doesNotThrow(()=>learningStore.touchSection('dut-1-1'))
  assert.equal(learningStore.get().recent.length,1)
  assert([...memory.keys()].some(key=>key.startsWith('calculus-studio.learning.dut.corrupt.')))
})

test('full backup round-trip preserves learning, practice, prefs and random quiz',async()=>{
  const events=new EventTarget()
  globalThis.window=events as unknown as Window & typeof globalThis
  memory.clear()
  const {learningStore}=await import('@/services/learning')
  const {practiceStore}=await import('@/services/practice')
  const {quizBankStore}=await import('@/services/quizBank')
  const {buildBackup,importBackup}=await import('@/services/backup')
  const {storage}=await import('@/services/storage')
  learningStore.reset();practiceStore.reset();quizBankStore.reset()
  learningStore.toggleStudied('card-1');learningStore.touchSection('dut-1-1')
  practiceStore.recordAttempt({id:'ex-1',sectionId:'dut-1-1',difficulty:'basic',kind:'choice',stem:'$1+1$',analysis:[],source:'test'} as never,'dut','A',false)
  storage.set('prefs',{defaultUniversity:'dut',language:'zh-CN',theme:'light'})
  const question=generateQuestion('chain-inverse-v2','advanced',{a:2,b:1})
  registerGenerated([question])
  const paper={id:'paper-1',source:'random' as const,createdAt:Date.now(),config:{chapters:[2] as [2],kind:'choice' as const,count:1,difficulty:'advanced' as const,shuffleQuestions:false,shuffleOptions:false},items:[{questionId:question.id,optionOrder:['A','B','C','D'] as ['A','B','C','D']}]}
  quizBankStore.startPaper(paper);quizBankStore.answer(paper.id,question.id,'A')
  const original=buildBackup()
  learningStore.reset();practiceStore.reset();quizBankStore.reset();storage.set('prefs',{defaultUniversity:null,language:'zh-CN',theme:'light'})
  const result=await importBackup(JSON.stringify(original),'overwrite')
  const restored=buildBackup()
  assert.deepEqual(restored.learning,original.learning)
  assert.deepEqual(restored.practice,original.practice)
  assert.deepEqual(restored.prefs,original.prefs)
  assert.deepEqual(restored.randomQuiz,original.randomQuiz)
  assert.equal(result.learning.studied,1)
  assert.equal(result.practice.attempts,1)
  assert.equal(result.randomQuiz.generated,1)
})

test('invalid backup JSON never clears current data',async()=>{
  const {buildBackup,importBackup}=await import('@/services/backup')
  const before=buildBackup()
  await assert.rejects(()=>importBackup('{not-json'))
  await assert.rejects(()=>importBackup(JSON.stringify({...before,learning:{studied:[],recent:[]}})))
  const after=buildBackup()
  assert.deepEqual(after.learning,before.learning)
  assert.deepEqual(after.practice,before.practice)
  assert.deepEqual(after.prefs,before.prefs)
  assert.deepEqual(after.randomQuiz,before.randomQuiz)
})

test('reset unregisters dynamic questions so the same template can be generated again',async()=>{
  const {quizBankStore}=await import('@/services/quizBank')
  const template=QUESTION_TEMPLATES.find(item=>item.id==='chain-inverse-v2')!
  const first=generateFromTemplate(template,new Set(),'dlut',random,'choice')
  assert(first)
  registerGenerated([first])
  quizBankStore.replaceState({version:1,generated:{[first.id]:first},attempts:[],wrong:{},knowledge:{},drafts:{}})
  assert.equal(QUIZ_QUESTIONS.filter(q=>q.templateId).length,1)
  quizBankStore.reset()
  assert.equal(Object.keys(quizBankStore.get().generated??{}).length,0)
  assert.equal(QUIZ_QUESTIONS.filter(q=>q.templateId).length,0)
  const second=generateFromTemplate(template,new Set(Object.keys(quizBankStore.get().generated??{})),'dlut',random,'choice')
  assert(second)
  assert.equal(second.templateId,first.templateId)
})

test('three-point polynomial impostor is rejected by strict identity validation',()=>{
  const spec={stem:'选择恒等于 $0$ 的式子。',options:['$0$','$1$','$2$','$3$'],explanation:['因为目标函数恒为零。'],reasons:['正确。','错误。','错误。','错误。'],
    evaluate:(option:number,x:number)=>option===0?(x-.17)*(x-.43)*(x-.71):option,target:()=>0,points:[.17,.43,.71]}
  assert.equal(validateMath(spec,true),false)
})

function blankExercise(answer: string, accept?: string[]): Exercise {
  return {
    id: `test-blank-${answer}`,
    sectionId: 'test-section',
    difficulty: 'basic',
    kind: 'blank',
    stem: '测试填空题',
    answer,
    accept,
    analysis: [],
    source: '回归测试',
  }
}

test('blank grading parses numeric syntax before comparing values', () => {
  assert.notEqual(gradeBlank(blankExercise('10'), '1 0').status, 'correct')
  assert.notEqual(gradeBlank(blankExercise('10/2'), '1 0/2').status, 'correct')
  assert.notEqual(gradeBlank(blankExercise('11/27'), '1 1/27').status, 'correct')
  assert.equal(gradeBlank(blankExercise('10/2'), '10 / 2').status, 'correct')
  assert.equal(gradeBlank(blankExercise('10'), '5*2').status, 'correct')
  assert.equal(gradeBlank(blankExercise('10'), 'not-a-number').status, 'invalid')
  assert.equal(gradeBlank(blankExercise('x^2+1'), '1+x^2').status, 'correct')
  assert.equal(gradeBlank(blankExercise('x^2+1'), 'x x').status, 'invalid')
  assert.equal(gradeBlank(blankExercise('x轴', ['x']), 'X 轴').status, 'correct')
})

test('blank grading accepts equivalent parameterized expressions', () => {
  assert.equal(gradeBlank(blankExercise('a^2/2'), 'a*a/2').status, 'correct')
  assert.equal(gradeBlank(blankExercise('a^2/2'), '(a^2)/2').status, 'correct')
  assert.equal(gradeBlank(blankExercise('a^2/2'), '0.5*a^2').status, 'correct')
  assert.equal(gradeBlank(blankExercise('2a^3+4a'), '2*a^3+4*a').status, 'correct')
  assert.equal(gradeBlank(blankExercise('(k1+k2)*x0^2/2'), '(k1+k2)x0^2/2').status, 'correct')
  assert.equal(gradeBlank(blankExercise('2*rho*g*H^3/3'), '2rho g H^3/3').status, 'correct')
  assert.equal(gradeBlank(blankExercise('a^2/2'), 'a^2/3').status, 'wrong')
  assert.equal(gradeBlank(blankExercise('a^2/2'), 'b^2/2').status, 'wrong')
  assert.equal(gradeBlank(blankExercise('e^x'), 'e*x').status, 'wrong')
})

test('failed backup persistence is reported and rolled back in memory', async () => {
  const { buildBackup, importBackup } = await import('@/services/backup')
  const before = buildBackup()
  const original = localStorage.setItem
  localStorage.setItem = () => { throw new Error('quota') }
  try {
    await assert.rejects(() => importBackup(JSON.stringify(before), 'overwrite'), /写入失败/)
  } finally {
    localStorage.setItem = original
  }
  const after = buildBackup()
  assert.deepEqual(after.learning, before.learning)
  assert.deepEqual(after.practice, before.practice)
  assert.deepEqual(after.randomQuiz, before.randomQuiz)
})

test('merge keeps submitted papers and drafts mutually exclusive', async () => {
  const { quizBankStore } = await import('@/services/quizBank')
  const q = generateQuestion('chain-inverse-v2', 'advanced', { a: 2, b: 1 })
  registerGenerated([q])
  const paper = { id: 'merge-paper', source: 'random' as const, createdAt: 1, config: { ...config, count: 1 }, items: [{ questionId: q.id, optionOrder: ['A', 'B', 'C', 'D'] as ['A', 'B', 'C', 'D'] }] }
  quizBankStore.reset()
  registerGenerated([q])
  quizBankStore.startPaper(paper)
  quizBankStore.answer(paper.id, q.id, 'A')
  quizBankStore.submit(paper.id)
  const submitted = quizBankStore.get()
  const [attempt] = submitted.attempts
  const imported = { ...submitted, attempts: [{ ...attempt, id: 'other-device', submittedAt: attempt.submittedAt + 1 }],
    drafts: { [paper.id]: { ...submitted.drafts[paper.id], updatedAt: Date.now() + 10000 } } }
  quizBankStore.mergeState(imported)
  assert.equal(quizBankStore.get().drafts[paper.id], undefined)
  assert.equal(quizBankStore.get().attempts.length, 1)
  assert.equal(quizBankStore.get().attempts[0].id, 'other-device')
  assert.equal((await quizBankStore.validateState(quizBankStore.get())).attempts.length, 1)
})

test('wrong answers and lab progress survive backup and unrelated corrupt questions', async () => {
  const { initializeQuizBank, quizBankStore } = await import('@/services/quizBank')
  const { buildBackup, importBackup } = await import('@/services/backup')
  const { labProgressStore } = await import('@/services/labProgress')
  quizBankStore.reset()
  labProgressStore.reset()
  const q = generateQuestion('chain-inverse-v2', 'advanced', { a: 2, b: 1 })
  const damaged = generateQuestion('chain-inverse-v2', 'advanced', { a: 3, b: 1 })
  const result = generateRandomPaper([q], { ...config, count: 1, shuffleOptions: false }, random)
  assert(result.ok)
  registerGenerated([q])
  quizBankStore.startPaper(result.paper)
  const wrongPick=q.kind==='choice'?q.options.find(o=>o.id!==q.answer)!.id:'false'
  quizBankStore.answer(result.paper.id, q.id, wrongPick)
  quizBankStore.submit(result.paper.id)
  const saved = JSON.parse(memory.get('calculus-studio.randomQuiz.v1')!)
  assert.equal(saved.generated[q.id].stem, undefined)
  saved.generated[damaged.id] = { ...damaged, parameters: { a: 10001, b: 1 } }
  memory.set('calculus-studio.randomQuiz.v1', JSON.stringify(saved))
  await initializeQuizBank()
  assert.equal(quizBankStore.get().attempts.length, 1)
  assert.equal(quizBankStore.get().wrong[q.id].lastAnswer, wrongPick)
  assert(memory.has('calculus-studio.randomQuiz.recovery'))
  labProgressStore.open('limit', { presetId: 'demo', num: { x: 1 }, sel: {}, flag: {} })
  const backup = JSON.stringify(buildBackup())
  labProgressStore.reset()
  quizBankStore.reset()
  await importBackup(backup, 'overwrite')
  assert.equal(quizBankStore.get().wrong[q.id].lastAnswer, wrongPick)
  assert.equal(labProgressStore.get().labs.limit.openedCount, 1)
  await importBackup(backup, 'merge')
  assert.equal(quizBankStore.get().attempts.length, 1)
})

test('short specialist papers, fixed display permutations and review preserve first answers', () => {
  const cfg = { ...config, chapters: [2] as [2], difficulty: 'advanced' as const, topic: '微分及其应用',
    count: 10, shuffleOptions: false }
  const questions = generateAdaptiveQuestions(cfg, [], [], () => .42)
  assert.equal(questions.length, 8)
  const ready = { ...cfg, count: questions.length }
  const first = generateRandomPaper(questions, ready, random)
  const second = generateRandomPaper(questions, ready, random)
  assert(first.ok && second.ok)
  const orders = (items: typeof first.paper.items) => Object.fromEntries(items.map(item => [item.questionId, item.optionOrder]))
  assert.deepEqual(orders(first.paper.items), orders(second.paper.items))
  assert(new Set(first.paper.items.map(item => {
    const question = questionForItem(item, questions)
    assert(question.kind === 'choice')
    return correctOptionLabel(question, item)
  })).size > 1)
  const q = questions[0]
  const attempt = gradePaper(first.paper, { [q.id]: q.answer }, questions)
  assert.deepEqual(generateAdaptiveQuestions({ ...cfg, mode: 'review' }, [attempt], questions, random).map(x=>x.id), [q.id])
  assert.equal(generateAdaptiveQuestions(cfg, [attempt], questions, random).length, 0)
})

test('weak mode stays on diagnosed topics and adaptive explores other topics', () => {
  const pool = generateAdaptiveQuestions({ ...config, chapters: [1], topic: '函数极限', count: 10 }, [], [], random)
  const attempt = history(pool, 0)
  const weak = generateAdaptiveQuestions({ ...config, mode: 'weak', count: 8 }, [attempt], pool, random)
  assert.equal(weak.length, 8)
  assert(weak.every(q=>q.topic==='函数极限'))
  const adaptive = generateAdaptiveQuestions({ ...config, mode: 'adaptive', count: 8 }, [attempt], pool, random)
  assert(adaptive.some(q=>q.topic!=='函数极限'))
})

test('numeric primary answer does not mask a valid polynomial alias', () => {
  assert.equal(gradeBlank(blankExercise('0', ['x^2']), 'x^2').status, 'correct')
  assert.equal(gradeBlank(blankExercise('0', ['x^2']), 'x^3').status, 'wrong')
})

test('read-only solution exercises are excluded from automatic practice statistics', async () => {
  const { practiceStats, practiceStore, sectionPractice } = await import('@/services/practice')
  const solution: Exercise = {
    id: 'test-solution', sectionId: 'test-section', difficulty: 'basic', kind: 'solution',
    stem: '测试解答题', analysis: [], source: '回归测试',
  }
  const state = {
    attempts: {
      [solution.id]: {
        exerciseId: solution.id, universityId: 'dlut', sectionId: solution.sectionId,
        difficulty: solution.difficulty, kind: solution.kind, correct: false, userAnswer: '', at: 1,
      },
    },
    wrong: {},
    marked: {},
  }
  assert.equal(practiceStats(state).answered, 0)
  assert.equal(sectionPractice(state, [solution]).total, 0)
  practiceStore.reset()
  practiceStore.recordAttempt(solution, 'dlut', '', false)
  assert.equal(practiceStore.get().wrong[solution.id], undefined)
})

test('DUT chapter 9 distractors are mathematically distinct', async () => {
  const { ch9 } = await import('@/data/exercises/dlut/ch9')
  const question = ch9.find((item) => item.id === 'q-dut-9-13-a2')
  assert(question)
  assert.equal(question.options?.length, 4)
  const values = question.options!.map((option) => {
    const plain = option
      .replace(/\$/g, '')
      .replace(/\\dfrac\{([^{}]+)\}\{([^{}]+)\}/g, '($1)/($2)')
      .replace(/(\d)e/g, '$1*e')
    return evalArithmetic(plain)
  })
  assert(values.every((value): value is number => value !== null))
  assert.equal(new Set(values.map((value) => value.toFixed(12))).size, 4)
  const correctValue = values['ABCD'.indexOf(question.answer!)]
  assert(Math.abs(correctValue! - (0.5 - 1 / (2 * Math.E))) < 1e-12)
})

test('all blank accept candidates are unique after normalization', () => {
  const duplicates: string[] = []
  for (const exercise of [...ALL_EXERCISES, ...CROSS_EXERCISES]) {
    if (exercise.kind !== 'blank' || !exercise.accept?.length) continue
    const seen = new Set<string>()
    if (exercise.answer) seen.add(normalizeAnswer(exercise.answer))
    for (const candidate of exercise.accept) {
      const normalized = normalizeAnswer(candidate)
      if (seen.has(normalized)) duplicates.push(`${exercise.id}: ${candidate}`)
      seen.add(normalized)
    }
  }
  assert.deepEqual(duplicates, [])
})

test('cross-problem blanks contain no duplicate accept candidates', async () => {
  const { CROSS_PROBLEMS } = await import('@/data/crossProblems')
  let checked = 0
  for (const problem of CROSS_PROBLEMS) {
    if (problem.type !== 'blank' || problem.correct === undefined) continue
    const candidates = [problem.correct, ...(problem.accept ?? [])]
    assert.equal(new Set(candidates).size, candidates.length, problem.id)
    checked++
  }
  assert(checked > 0)
})

test('DUT chapter 7 projection notation renders with KaTeX', async () => {
  const [{ ch7: course }, { ch7: exercises }, katex] = await Promise.all([
    import('@/data/dut/ch7'),
    import('@/data/exercises/dlut/ch7'),
    import('katex'),
  ])
  const strings: string[] = []
  const collect = (value: unknown) => {
    if (typeof value === 'string') strings.push(value)
    else if (Array.isArray(value)) value.forEach(collect)
    else if (value && typeof value === 'object') Object.values(value).forEach(collect)
  }
  collect(course)
  collect(exercises)
  const projectionStrings = strings.filter((text) => text.includes('operatorname{Prj}'))
  const projectionCount = projectionStrings.reduce(
    (count, text) => count + (text.match(/\\operatorname\{Prj\}/g) ?? []).length,
    0,
  )
  assert.equal(projectionCount, 12)
  assert(!strings.some((text) => text.includes('\\Prj')))
  for (const text of projectionStrings) {
    for (const match of text.matchAll(/\$([^$]+)\$/g)) {
      katex.renderToString(match[1], { throwOnError: true })
    }
  }
})

test('cross-problem option delimiters are balanced', async () => {
  const { CROSS_PROBLEMS } = await import('@/data/crossProblems')
  const problem = CROSS_PROBLEMS.find((item) => item.id === 'xp-dut-9-8-1')
  assert(problem)
  assert.equal(problem.options?.[2], '$L$ 两端点间的距离')
  for (const option of problem.options ?? []) {
    assert.equal((option.match(/\$/g) ?? []).length % 2, 0, option)
  }
})

test('open solution and proof templates render, validate and restore for every parameter set', async () => {
  const [{ OPEN_TEMPLATES }, { generateOpenQuestion, restoreGenerated, randomOpenQuestion, isOpenQuestion }, katex] = await Promise.all([
    import('@/quiz/openTemplates'),
    import('@/quiz/questionGenerator'),
    import('katex'),
  ])
  const render = (text: string, strict = false) => {
    assert.equal((text.match(/\$/g) ?? []).length % 2, 0, text)
    const parts = text.split('$')
    for (let i = 1; i < parts.length; i += 2) katex.renderToString(parts[i], { throwOnError: true, strict: strict ? 'error' : false })
  }
  assert.equal(QUESTION_TEMPLATES.length, 162)
  assert.equal(OPEN_TEMPLATES.length, 32)
  const structures = new Set<string>()
  let total = 0
  for (const template of OPEN_TEMPLATES) {
    assert(!structures.has(template.structure), template.structure)
    structures.add(template.structure)
    const sets = template.keys.reduce<Record<string, number>[]>((rows, key) =>
      rows.flatMap(row => template.domain[key].map(value => ({ ...row, [key]: value }))), [{}])
    for (const parameters of sets) {
      const question = generateOpenQuestion(template.id, parameters)
      assert.equal(question.id, 'og:' + template.id + ':' + template.keys.map(key => parameters[key]).join(','))
      assert.equal(question.kind, template.kind)
      assert.equal(question.difficulty, template.difficulty)
      assert(question.answerText?.trim(), template.id + ' answerText')
      assert(question.solution.length >= 2, template.id + ' solution')
      assert(question.keySteps.length >= 2, template.id + ' keySteps')
      assert(question.pitfalls.length >= 2, template.id + ' pitfalls')
      assert(question.selfCheck.length >= 2, template.id + ' selfCheck')
      assert.deepEqual(question.explanation, question.solution)
      for (const text of [question.stem, ...question.solution, ...question.keySteps, ...question.pitfalls, ...question.selfCheck, question.answerText!]) {
        try { render(text,template.id.includes('c112-')) } catch (error) { throw new Error(template.id + ': ' + text + ' :: ' + (error instanceof Error ? error.message : String(error)), { cause: error }) }
      }
      assert.deepEqual(restoreGenerated({ [question.id]: question })[0], question)
      assert(isOpenQuestion(question))
      total++
    }
  }
  const examProof = randomOpenQuestion(3, 'exam', '罗尔定理', 'dlut', random)
  assert(examProof && isOpenQuestion(examProof) && examProof.kind === 'proof')
  console.log(OPEN_TEMPLATES.length + ' open templates / ' + total + ' verified parameter combinations')
  assert(total >= 60)
})

test('open papers defer self-grade until after submission and keep written responses', async () => {
  const { quizBankStore, serializeQuizArchive } = await import('@/services/quizBank')
  const { isOpenQuestion } = await import('@/quiz/questionGenerator')
  quizBankStore.reset()
  const base: QuizPaperConfig = { chapters: [1, 2], count: 6, difficulty: 'mixed', shuffleQuestions: false, shuffleOptions: false, kind: 'solution' }
  const solutions = generateAdaptiveQuestions(base, [], [], random)
  assert.equal(solutions.length, 6)
  assert(solutions.every(q => q.kind === 'solution'))
  const proofs = generateAdaptiveQuestions({ ...base, kind: 'proof' }, [], [], random)
  assert(proofs.length > 0 && proofs.every(q => q.kind === 'proof'))
  const mixed = generateAdaptiveQuestions({ ...base, kind: 'mixed', chapters: [1, 2, 3, 4], count: 20 }, [], [], random)
  assert(mixed.every(q => isOpenQuestion(q) || q.kind === 'choice' || q.kind === 'truefalse'))
  assert(mixed.some(q => isOpenQuestion(q)), 'mixed papers should include some open questions')
  assert(mixed.some(q => !isOpenQuestion(q)), 'mixed papers should keep objective questions')

  registerGenerated(solutions)
  const result = generateRandomPaper(solutions, base, random)
  assert(result.ok)
  const paper = result.paper
  assert(paper.items.every(item => item.optionOrder.length === 0))
  quizBankStore.startPaper(paper)
  const first = solutions[0]
  quizBankStore.saveResponse(paper.id, first.id, '设辅助函数并验证罗尔定理条件……')
  const attempt = quizBankStore.submit(paper.id)
  assert(attempt)
  assert.equal(attempt.correctCount, 0)
  assert.equal(attempt.accuracy, 0)
  assert.equal(attempt.answers.every(answer => answer.answer === null && !answer.correct), true)
  assert.equal(attempt.responses?.[first.id], '设辅助函数并验证罗尔定理条件……')
  assert(attempt.items.every(item => item.optionOrder.length === 0))
  assert.equal(quizBankStore.get().wrong[first.id], undefined)
  assert.equal(Object.keys(quizBankStore.get().knowledge).length, 0)

  quizBankStore.selfGrade(attempt.id, solutions[2].id, 'self-partial')
  const regraded = quizBankStore.get().attempts[0]
  assert.equal(regraded.answers.find(answer => answer.questionId === solutions[2].id)?.selfGrade, 'self-partial')
  assert.equal(regraded.answers.find(answer => answer.questionId === solutions[2].id)?.correct, false)
  assert.equal(regraded.accuracy, 0)
  assert.equal(quizBankStore.get().wrong[solutions[2].id], undefined)

  const archive = serializeQuizArchive(quizBankStore.get())
  quizBankStore.reset()
  assert(!QUIZ_QUESTION_BY_ID.has(first.id))
  await quizBankStore.importArchive(archive)
  assert.equal(quizBankStore.get().attempts[0].responses?.[first.id], '设辅助函数并验证罗尔定理条件……')
  assert.equal(quizBankStore.get().attempts[0].answers.find(answer => answer.questionId === solutions[2].id)?.selfGrade, 'self-partial')
  assert.equal(QUIZ_QUESTION_BY_ID.get(first.id)?.kind, 'solution')
  const corrupt = JSON.parse(archive)
  corrupt.data.attempts[0].items[0].optionOrder = ['A', 'B', 'C', 'D']
  await assert.rejects(() => quizBankStore.importArchive(JSON.stringify(corrupt)))
  assert.equal(quizBankStore.get().attempts.length, 1)
})

test('cloud-sync replaceState round-trip keeps self-grades, responses, drafts and option snapshots', async () => {
  const { quizBankStore, serializeQuizArchive } = await import('@/services/quizBank')
  const { isOpenQuestion } = await import('@/quiz/questionGenerator')
  quizBankStore.reset()
  const cfg: QuizPaperConfig = { ...config, count: 8, kind: 'mixed', difficulty: 'mixed', shuffleQuestions: false, shuffleOptions: true }
  const pool = generateAdaptiveQuestions(cfg, [], [], random)
  registerGenerated(pool)
  const openQuestion = generateOpenQuestion('open-c112-recurrence-rational-v2', { a: 3 })
  pool.push(openQuestion)
  registerGenerated([openQuestion])
  const choiceQuestion = pool.find(q => q.kind === 'choice')
  assert(openQuestion && choiceQuestion)
  const submitted = generateRandomPaper(pool, { ...cfg, count: pool.length }, random)
  const draft = generateRandomPaper(pool, { ...cfg, count: pool.length }, random)
  assert(submitted.ok && draft.ok, JSON.stringify({ pool: pool.length, submitted, draft }))

  const responseText = '换元后回代，注意绝对值与定义域。'
  const wrongChoice = choiceQuestion.options.find(option => option.id !== choiceQuestion.answer)!.id
  quizBankStore.startPaper(submitted.paper)
  quizBankStore.goTo(submitted.paper.id, submitted.paper.items.findIndex(item => item.questionId === openQuestion.id))
  quizBankStore.saveResponse(submitted.paper.id, openQuestion.id, responseText)
  quizBankStore.goTo(submitted.paper.id, submitted.paper.items.findIndex(item => item.questionId === choiceQuestion.id))
  quizBankStore.answer(submitted.paper.id, choiceQuestion.id, wrongChoice)
  const attempt = quizBankStore.submit(submitted.paper.id)
  assert(attempt)
  quizBankStore.selfGrade(attempt.id, openQuestion.id, 'self-partial')
  quizBankStore.startPaper(draft.paper)
  quizBankStore.goTo(draft.paper.id, draft.paper.items.findIndex(item => item.questionId === openQuestion.id))
  quizBankStore.answer(draft.paper.id, openQuestion.id, 'self-correct')
  quizBankStore.saveResponse(draft.paper.id, openQuestion.id, '尚未提交的草稿解答')
  quizBankStore.toggleMarked(draft.paper.id, openQuestion.id)
  assert(quizBankStore.get().drafts[draft.paper.id].marked.includes(openQuestion.id), 'mark before snapshot')
  quizBankStore.goTo(draft.paper.id, 3)

  const snapshot = JSON.parse(JSON.stringify(quizBankStore.get()))
  quizBankStore.reset()
  assert(!QUIZ_QUESTION_BY_ID.has(openQuestion.id))
  quizBankStore.replaceState(snapshot)

  const restored = quizBankStore.get()
  assert.equal(restored.attempts.length, 1)
  assert.equal(restored.attempts[0].responses?.[openQuestion.id], responseText)
  assert.equal(restored.attempts[0].answers.find(answer => answer.questionId === openQuestion.id)?.answer, null)
  assert.equal(restored.attempts[0].answers.find(answer => answer.questionId === openQuestion.id)?.selfGrade, 'self-partial')
  assert.deepEqual(restored.attempts[0].items, snapshot.attempts[0].items)
  assert.equal(restored.wrong[openQuestion.id], undefined)
  const restoredDraft = restored.drafts[draft.paper.id]
  assert(restoredDraft)
  assert.equal(restoredDraft.answers[openQuestion.id], 'self-correct')
  assert(restoredDraft.marked.includes(openQuestion.id), 'mark after snapshot: ' + JSON.stringify({ open: openQuestion.id, marked: restoredDraft.marked, items: restoredDraft.paper.items.map(item => item.questionId) }))
  assert.equal(restoredDraft.currentIndex, 3)
  assert.deepEqual(restoredDraft.paper, snapshot.drafts[draft.paper.id].paper)
  assert.equal(QUIZ_QUESTION_BY_ID.get(openQuestion.id)?.kind, openQuestion.kind)
  assert.equal(JSON.parse(serializeQuizArchive(restored)).question_attempts.length, 1)

  quizBankStore.reload()
  assert.equal(quizBankStore.get().attempts[0].responses?.[openQuestion.id], responseText)
  assert.equal(quizBankStore.get().drafts[draft.paper.id]?.answers[openQuestion.id], 'self-correct')
})

test('pre-B4 papers without optionOrder migrate to the original A-D display order', async () => {
  const { quizBankStore, initializeQuizBank } = await import('@/services/quizBank')
  quizBankStore.reset()
  memory.delete('calculus-studio.randomQuiz.recovery')
  const question = generateQuestion('chain-inverse-v2', 'advanced', { a: 2, b: 1 })
  registerGenerated([question])
  const submitted = generateRandomPaper([question], { ...config, count: 1, kind: 'choice', difficulty: 'mixed' }, random)
  assert(submitted.ok)
  quizBankStore.startPaper(submitted.paper)
  quizBankStore.answer(submitted.paper.id, question.id, question.answer)
  assert(quizBankStore.submit(submitted.paper.id))
  const draftPaper = generateRandomPaper([question], { ...config, count: 1, kind: 'choice', difficulty: 'mixed' }, random)
  assert(draftPaper.ok)
  quizBankStore.startPaper(draftPaper.paper)
  quizBankStore.answer(draftPaper.paper.id, question.id, question.answer)
  const legacy = JSON.parse(JSON.stringify(quizBankStore.persistedState()))
  delete legacy.attempts[0].items[0].optionOrder
  delete legacy.drafts[draftPaper.paper.id].paper.items[0].optionOrder
  memory.set('calculus-studio.randomQuiz.v1', JSON.stringify(legacy))
  await initializeQuizBank()
  const restored = quizBankStore.get()
  assert.equal(restored.attempts.length, 1)
  assert.deepEqual(restored.attempts[0].items[0].optionOrder, ['A', 'B', 'C', 'D'])
  assert.deepEqual(restored.drafts[draftPaper.paper.id]?.paper.items[0].optionOrder, ['A', 'B', 'C', 'D'])
  assert.equal(restored.drafts[draftPaper.paper.id]?.answers[question.id], question.answer)
  assert(!memory.has('calculus-studio.randomQuiz.recovery'))
})

test('exam-difficulty papers combine closed templates with open solution and proof items', async () => {
  const { isOpenQuestion } = await import('@/quiz/questionGenerator')
  const examConfig: QuizPaperConfig = { chapters: [1, 2, 3, 4], count: 5, difficulty: 'exam', kind: 'mixed', shuffleQuestions: true, shuffleOptions: true }
  const mixedDraws = Array.from({ length: 6 }, () => generateAdaptiveQuestions(examConfig, [], [], random))
  assert(mixedDraws.every(draw => draw.length === 5 && draw.every(q => q.difficulty === 'exam')))
  const mixed = mixedDraws.flat()
  assert(mixed.some(q => isOpenQuestion(q)) && mixed.some(q => !isOpenQuestion(q)))
  const solutions = generateAdaptiveQuestions({ ...examConfig, kind: 'solution' }, [], [], random)
  assert.equal(solutions.length, 5)
  assert(solutions.every(q => q.kind === 'solution' && isOpenQuestion(q)))
  const proofs = generateAdaptiveQuestions({ ...examConfig, kind: 'proof' }, [], [], random)
  assert.equal(proofs.length, 5)
  assert(proofs.every(q => q.kind === 'proof'))
  const closedExam = QUESTION_TEMPLATES.filter(template => template.difficulty === 'exam')
  assert.equal(closedExam.length, 29)
  assert([1, 2, 3, 4].every(chapter => closedExam.some(template => template.chapter === chapter)))
  registerGenerated([...mixed, ...solutions, ...proofs])
  const openPaper = generateRandomPaper(solutions, { ...examConfig, kind: 'solution' }, random)
  assert(openPaper.ok)
  assert(openPaper.paper.items.every(item => isOpenQuestion(solutions.find(q => q.id === item.questionId)!)))
})

test('exam-level exercises from three textbooks are complete, unique and render', async () => {
  const katex = await import('katex')
  const [dut, tj, pk, dut2, tj2, pk2] = await Promise.all([
    import('@/data/exercises/dlut/examLevel'),
    import('@/data/exercises/tongji/examLevel'),
    import('@/data/exercises/pku/examLevel'),
    import('@/data/exercises/dlut/examLevel2'),
    import('@/data/exercises/tongji/examLevel2'),
    import('@/data/exercises/pku/examLevel2'),
  ])
  const sectionIds = new Set(Object.values(COURSES).flatMap(course =>
    course.chapters.flatMap(chapter => chapter.sections.map(section => section.id))))
  const render = (text: string) => {
    assert.equal((text.match(/\$/g) ?? []).length % 2, 0, text)
    for (const match of text.matchAll(/\$([^$]+)\$/g)) katex.renderToString(match[1], { throwOnError: true })
  }
  const seen = new Set<string>()
  for (const [name, list, expected] of [
    ['dlut', [...dut.examLevel, ...dut2.examLevel2], 32],
    ['tongji', [...tj.examLevel, ...tj2.examLevel2], 48],
    ['pku', [...pk.examLevel, ...pk2.examLevel2], 48],
  ] as const) {
    assert.equal(list.length, expected, name)
    const chapters = new Map<number, number>()
    const kinds = new Map<string, number>()
    for (const exercise of list) {
      assert(!seen.has(exercise.id), exercise.id)
      seen.add(exercise.id)
      assert.equal(exercise.difficulty, 'exam', exercise.id)
      assert(sectionIds.has(exercise.sectionId), exercise.id + ' section ' + exercise.sectionId)
      assert(exercise.analysis.length > 0, exercise.id)
      chapters.set(Number(exercise.sectionId.split('-')[1]), (chapters.get(Number(exercise.sectionId.split('-')[1])) ?? 0) + 1)
      kinds.set(exercise.kind, (kinds.get(exercise.kind) ?? 0) + 1)
      if (exercise.kind === 'choice') {
        assert.equal(exercise.options?.length, 4, exercise.id)
        assert.equal(new Set(exercise.options).size, 4, exercise.id)
        assert(['A', 'B', 'C', 'D'].includes(exercise.answer ?? ''), exercise.id)
      } else if (exercise.kind === 'blank') {
        assert(!!exercise.answer || !!exercise.accept?.length, exercise.id)
      } else {
        assert((exercise.solution?.length ?? 0) >= 2, exercise.id)
      }
      for (const text of [exercise.stem, ...(exercise.options ?? []), ...exercise.analysis,
        ...(exercise.hint ?? []), ...(exercise.solution ?? [])]) {
        try { render(text) } catch (error) { throw new Error(exercise.id + ': ' + text, { cause: error }) }
      }
    }
    assert([...chapters.values()].every(count => count === 4), name + ' chapter coverage')
    console.log(name + ' exam-level: ' + list.length + ' items, kinds ' + JSON.stringify([...kinds]))
  }
  assert.equal(seen.size, 128)
  const totals = ['dlut', 'tongji', 'pku'].map(uni => {
    const list = ALL_EXERCISES.filter(e => universityOfExercise(e.id) === uni)
    return uni + ' ' + list.length + ': ' + ['basic', 'intermediate', 'advanced', 'exam']
      .map(tier => tier + '=' + list.filter(e => e.difficulty === tier).length).join(' ')
  })
  console.log('exercise tiers ' + totals.join(' | '))
})

function generatedSnapshot(question: QuizQuestion) {
  const { templateId, templateVersion, contentHash, parameters, difficulty, textbook, kind } = question
  return { snapshotVersion: GENERATED_SNAPSHOT_VERSION, templateId, templateVersion, contentHash,
    parameters, difficulty, textbook, kind }
}

test('C.1.1 SHA-256 matches standard vectors and Node crypto across block boundaries', () => {
  assert.equal(sha256Hex('abc'), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad')
  assert.equal(sha256Hex(''), 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855')
  for (const text of ['x'.repeat(55), 'x'.repeat(56), 'x'.repeat(63), 'x'.repeat(64), 'x'.repeat(65),
    '高等数学'.repeat(100), Array.from({ length: 200 }, (_, index) => String.fromCharCode(index)).join('')]) {
    assert.equal(sha256Hex(text), createHash('sha256').update(text, 'utf8').digest('hex'))
  }
  assert.equal(stableStringify({ b: 1, a: { d: 2, c: 3 } }), stableStringify({ a: { c: 3, d: 2 }, b: 1 }))
  assert.notEqual(stableStringify(NaN), stableStringify(null))
  assert.equal(stableStringify(Infinity), '{"$number":"Infinity"}')
})

test('C.1.2 all 292 active and historical template baselines remain unchanged', () => {
  assert.equal(QUESTION_TEMPLATES.length + OPEN_TEMPLATES.length, 194)
  assert.equal(TEMPLATE_BY_ID.size, 247)
  assert.equal(OPEN_TEMPLATE_BY_ID.size, 45)
  assert.equal(Object.keys(TEMPLATE_BASELINES).length, 292)
  assertTemplateBaselines([...TEMPLATE_BY_ID.values(), ...OPEN_TEMPLATE_BY_ID.values()])
  const template = TEMPLATE_BY_ID.get('sequence-v1')!
  assert.notEqual(templateBaselineHash({ ...template, build: point => ({ ...template.build(point), stem: 'tampered' }) }),
    TEMPLATE_BASELINES['sequence-v1'])
})

test('C.1.1 registries and exercise version graphs reject ambiguity and broken chains', () => {
  assert.throws(() => createTemplateRegistry([{ id: 'duplicate', version: 1 }, { id: 'duplicate', version: 1 }]), /ID 冲突/)
  assert.throws(() => createTemplateRegistry([{ id: '', version: 1 }]), /ID 冲突/)
  for (const version of [0, -1, 1.5, Number.MAX_SAFE_INTEGER + 1]) {
    assert.throws(() => createTemplateRegistry([{ id: 'x', version }]), /版本无效/)
  }
  assert.throws(() => assertUniqueVersionIds([{ id: 'x' }, { id: 'x' }]), /ID 冲突/)
  assert.throws(() => assertVersionGraph([{ id: 'x', supersededBy: 'missing' }]), /不存在/)
  assert.throws(() => assertVersionGraph([{ id: 'x', supersededBy: 'x' }]), /不能替代自身/)
  assert.throws(() => assertVersionGraph([
    { id: 'x', supersededBy: 'y' }, { id: 'y', supersededBy: 'x' },
  ]), /成环/)
  for (const revision of [0, -1, 1.5, Number.MAX_SAFE_INTEGER + 1]) {
    assert.throws(() => assertVersionGraph([{ id: 'x', revision }]), /修订号/)
  }
  assertVersionGraph([{ id: 'x', revision: 1, supersededBy: 'y' }, { id: 'y', revision: 2 }])
  assertVersionGraph(ALL_EXERCISE_VERSIONS)
})

test('C.1.1 visible cross-textbook views exclude old versions while historical IDs remain readable', () => {
  for (const [oldId, newId] of [
    ['xp-pk-2-10-3', 'xp-pk-2-10-3-v2'],
    ['xp-pk-5-1-2', 'xp-pk-5-1-2-v2'],
    ['xp-dut-8-15-2', 'q-dut-8-15-b1'],
    ['xp-c112-extra-a-dut-10-3-a-v3', 'xp-c112-extra-a-dut-10-3-a-v4'],
  ]) {
    const old = CROSS_PROBLEMS.find(item => item.id === oldId)
    assert.equal(old?.hidden, true)
    assert.equal(old?.supersededBy, newId)
    assert.ok(!VISIBLE_CROSS_PROBLEMS.some(item => item.id === oldId))
    assert.ok(CROSS_PROBLEMS.some(item => item.id === oldId))
  }
  assert.ok(VISIBLE_CROSS_PROBLEMS.some(item => item.id === 'xp-pk-2-10-3-v2' && item.revision === 2))
  assert.ok(VISIBLE_CROSS_PROBLEMS.some(item => item.id === 'xp-pk-5-1-2-v2' && item.revision === 2))
  assert.equal(ALL_EXERCISE_VERSIONS.length, TEXTBOOK_EXERCISE_VERSIONS.length + CROSS_EXERCISE_VERSIONS.length + CROSS_REVIEW_EXERCISE_VERSIONS.length)
  assert.equal(ALL_EXERCISES.length, TEXTBOOK_EXERCISE_VERSIONS.filter(item => !item.hidden).length)
  assert.ok(TEXTBOOK_EXERCISE_VERSIONS.length >= 2364)
  assert.equal(CROSS_EXERCISE_VERSIONS.length, 539)
  assert.equal(CROSS_EXERCISE_VERSIONS.length, CROSS_EXERCISES.length + CROSS_EXERCISE_VERSIONS.filter(item => item.hidden).length)
  assert.equal(CROSS_EXERCISE_VERSIONS.filter(item => item.hidden).length, 19)
  assert.equal(exerciseById('xp-dut-8-15-2')?.id, 'xp-dut-8-15-2')
  assert.equal(exerciseById('q-dut-8-15-b1')?.id, 'q-dut-8-15-b1')
  assert.equal(exerciseById('xp-pk-5-1-2')?.id, 'xp-pk-5-1-2')
  assert.equal(exerciseById('xp-pk-5-1-2-v2')?.id, 'xp-pk-5-1-2-v2')
  assert.ok(!ALL_EXERCISES.some(item => item.id === 'xp-pk-5-1-2-v2'))
})

test('C.1.1 historical attempts, wrong items and marks do not transfer to replacement IDs', () => {
  const storageKey = storage.getStorageKey('practice.v1')
  const previousRaw = localStorage.getItem(storageKey)
  const previousState = practiceStore.get()
  const oldExercise = exerciseById('xp-dut-8-15-2')!
  const newExercise = exerciseById('q-dut-8-15-b1')!
  try {
    practiceStore.replace({ attempts: {}, wrong: {}, marked: {} })
    practiceStore.recordAttempt(oldExercise, 'dut', 'B', false)
    practiceStore.markExercise(oldExercise, 'dut')
    practiceStore.reload()
    assert.equal(practiceStore.get().attempts[oldExercise.id].correct, false)
    assert.equal(practiceStore.get().wrong[oldExercise.id].wrongCount, 1)
    assert.ok(practiceStore.get().marked[oldExercise.id])
    for (const collection of ['attempts', 'wrong', 'marked'] as const) {
      assert.equal(practiceStore.get()[collection][newExercise.id], undefined)
    }
    assert.equal(practiceStats(practiceStore.get()).answered, 1)
    assert.equal(practiceStats(practiceStore.get()).markedTotal, 1)
  } finally {
    practiceStore.replace(previousState)
    if (previousRaw === null) localStorage.removeItem(storageKey)
    else localStorage.setItem(storageKey, previousRaw)
    practiceStore.reload()
  }
})

test('C.1.1 all 19 cleaned choices retain their original correct letters and shuffled grading', () => {
  const answers: Record<string, string> = {
    'xp-pk-5-1-1': 'A', 'xp-pk-5-1-2': 'C', 'xp-pk-5-2-1': 'A', 'xp-pk-5-2-2': 'A',
    'xp-pk-5-4-1': 'C', 'xp-pk-5-4-2': 'C', 'xp-pk-5-5-1': 'B', 'xp-pk-5-3-1': 'A',
    'xp-tj-8-1-choice-1': 'A', 'xp-tj-8-1-choice-2': 'B', 'xp-tj-8-2-choice-1': 'B',
    'xp-tj-8-2-choice-2': 'B', 'xp-tj-8-3-choice-1': 'A', 'xp-tj-8-4-choice-1': 'D',
    'xp-tj-8-4-choice-2': 'D', 'xp-tj-8-5-choice-1': 'C', 'xp-tj-8-5-choice-2': 'C',
    'xp-tj-8-6-choice-1': 'D', 'xp-tj-8-6-choice-2': 'C',
  }
  assert.equal(Object.keys(answers).length, 19)
  for (const [id, letter] of Object.entries(answers)) {
    const problem = VISIBLE_CROSS_PROBLEMS.find(item => item.id === (id === 'xp-pk-5-1-2' ? 'xp-pk-5-1-2-v2' : id))
    assert.ok(problem, id)
    assert.ok(problem.options!.every(option => !/^[A-D][.)]\s/.test(option)), id)
    assert.equal(problem.correct, letter)
    const exercise = toExercise(problem)!
    const question: QuizQuestion = {
      id, chapter: 1, topic: '跨教材精选', kind: 'choice', difficulty: exercise.difficulty,
      stem: exercise.stem, answer: exercise.answer!, explanation: exercise.analysis,
      options: exercise.options!.map((text, index) => ({ id: 'ABCD'[index] as 'A' | 'B' | 'C' | 'D', text })),
    }
    const paper = generateRandomPaper([question], { chapters: [1], kind: 'choice', count: 1,
      difficulty: exercise.difficulty, shuffleQuestions: false, shuffleOptions: true }, random)
    assert.ok(paper.ok)
    const item = paper.paper.items[0]
    assert.deepEqual([...item.optionOrder].sort(), ['A', 'B', 'C', 'D'])
    const graded = gradePaper(paper.paper, { [id]: letter }, [question])
    assert.equal(graded.correctCount, 1)
    assert.equal(isCorrectAnswer(questionForItem(item, [question]), 'ABCD'[(letter.charCodeAt(0) - 64) % 4]), false)
  }
  const replacement = VISIBLE_CROSS_PROBLEMS.find(item => item.id === 'xp-pk-5-1-2-v2')!
  assert.deepEqual(replacement.options, ['$\\overrightarrow{AC}$', '$\\overrightarrow{BC}$', '$(-1,-2,-3)$', '$(2,4,7)$'])
  assert.equal(replacement.correct, 'C')
})

test('C.1.1 Newton-Leibniz and Stokes repairs have independent mathematical checks', () => {
  const F = (x: number) => x === 0 ? 0 : x * x * Math.sin(1 / x)
  const f = (x: number) => x === 0 ? 0 : 2 * x * Math.sin(1 / x) - Math.cos(1 / x)
  assert.equal(F(-1), -Math.sin(1))
  assert.equal(F(1), Math.sin(1))
  assert.ok(Math.abs(F(1) - F(-1) - 2 * Math.sin(1)) < 1e-12)
  for (const x of [-0.73, -0.11, 0.17, 0.82]) {
    const h = 1e-6
    assert.ok(Math.abs((F(x + h) - F(x - h)) / (2 * h) - f(x)) < 1e-5)
  }
  assert.equal(f(0), 0)
  assert.ok(Math.abs(f(1 / (2 * Math.PI)) + 1) < 1e-12)
  assert.ok(Math.abs(f(1 / Math.PI) - 1) < 1e-12)
  for (let index = 1; index <= 10000; index++) assert.ok(Math.abs(f(index / 10000)) <= 3)
  // 中点法跨振荡不连续点收敛慢；原函数差分提供精确结果，数值积分只作独立 sanity check。
  const midpointIntegral = Array.from({ length: 20000 }, (_, index) => f(-1 + (index + 0.5) / 10000)).reduce((a, b) => a + b, 0) / 10000
  assert.ok(Math.abs(midpointIntegral - 2 * Math.sin(1)) < 6e-4)
  const newton = CROSS_PROBLEMS.find(item => item.id === 'xp-pk-2-10-3-v2')!
  assert.ok(newton.answer.join('').includes('不连续'))
  assert.ok(newton.answer.join('').includes('充分条件'))

  const integrateEdge = (point: (t: number) => [number, number, number], steps = 10000) => {
    const dx = 1 / steps
    let sum = 0
    for (let index = 0; index < steps; index++) {
      const [x, y, z] = point((index + 0.5) * dx)
      const [xn, yn, zn] = point((index + 1.5) * dx)
      sum += x * (yn - y) + y * (zn - z) + z * (xn - x)
    }
    return sum
  }
  const lineIntegral = integrateEdge(t => [t, 0, 1 - t]) +
    integrateEdge(t => [1 - t, t, 0]) + integrateEdge(t => [0, 1 - t, t])
  assert.ok(Math.abs(lineIntegral - 1.5) < 1e-10)
  const stokes = CROSS_PROBLEMS.find(item => item.id === 'xp-dut-9-21-3')!
  assert.equal(stokes.sectionId, 'dut-9-9')
  assert.ok(stokes.answer.join('').includes('\\dfrac{3}{2}'))
})

test('C.1.1 modern, legacy and open generated snapshots restore exact content', () => {
  const questions = [
    generateQuestion('sequence-v1', 'intermediate', { a: 2, b: 3, c: 4, n: 4 }, 'dut', 'choice', 1),
    generateQuestion('sequence-v1', 'intermediate', { a: 2, b: 3, c: 4, n: 4 }, 'dut', 'choice', 2),
    generateQuestion('sequence-v1', 'basic', { a: 2, b: 3, c: 4, n: 2 }, 'pku', 'truefalse', 1),
    generateOpenQuestion('open-limit-param-v1', { a: 1, b: 2 }, 'dut'),
  ]
  const raw = Object.fromEntries(questions.map(question => [question.id, generatedSnapshot(question)]))
  assert.deepEqual(restoreGenerated(raw), questions)
  for (const question of questions) {
    const modern = generatedSnapshot(question)
    const legacy = { ...modern }
    delete legacy.snapshotVersion
    delete legacy.templateVersion
    delete legacy.contentHash
    assert.deepEqual(restoreGenerated({ [question.id]: legacy }), [question])
  }
})

test('C.1.2 retired templates stay out of new papers while modern and legacy snapshots still restore', () => {
  const supersededBases = new Set<string>([...DOMAIN_SUPERSEDED_IDS, ...STRUCTURE_SUPERSEDED_IDS])
  const retiredClosed = LEGACY_EXAM_TEMPLATES.filter(template => supersededBases.has(template.id.replace(/-v2$/, '')))
  assert.equal(supersededBases.size, 44)
  assert.equal(retiredClosed.length, 44)
  for (const template of retiredClosed) {
    assert(!QUESTION_TEMPLATES.some(active => active.id === template.id), template.id)
    assert(TEMPLATE_BASELINES[template.id], template.id)
    const parameterSets = template.keys.reduce<Record<string, number>[]>((rows, key) =>
      rows.flatMap(parameters => template.domain[key].map(value => ({ ...parameters, [key]: value }))), [{}])
    const parameters = parameterSets.find(candidate => validateMath(template.build(candidate), true))
    assert(parameters, template.id + ' has no restorable legal parameters')
    const question = generateQuestion(template.id, template.difficulty, parameters)
    const modern = generatedSnapshot(question)
    const legacy = { ...modern }
    delete legacy.snapshotVersion
    delete legacy.templateVersion
    delete legacy.contentHash
    assert.deepEqual(restoreGenerated({ [question.id]: modern }), [question], template.id)
    assert.deepEqual(restoreGenerated({ [question.id]: legacy }), [question], template.id)
  }

  assert.equal(LEGACY_OPEN_TEMPLATES.length, 13)
  for (const template of LEGACY_OPEN_TEMPLATES) {
    assert(!OPEN_TEMPLATES.some(active => active.id === template.id), template.id)
    assert(TEMPLATE_BASELINES[template.id], template.id)
    const parameters = Object.fromEntries(template.keys.map(key => [key, template.domain[key][0]]))
    const question = generateOpenQuestion(template.id, parameters)
    const modern = generatedSnapshot(question)
    const legacy = { ...modern }
    delete legacy.snapshotVersion
    delete legacy.templateVersion
    delete legacy.contentHash
    assert.deepEqual(restoreGenerated({ [question.id]: modern }), [question], template.id)
    assert.deepEqual(restoreGenerated({ [question.id]: legacy }), [question], template.id)
  }
})

test('C.1.1 generated snapshot tampering is rejected without executing stored content', () => {
  const question = generateQuestion('sequence-v1', 'intermediate', { a: 2, b: 3, c: 4, n: 4 }, 'dut', 'choice', 1)
  const snapshot = generatedSnapshot(question)
  const reject = (value: unknown, pattern?: RegExp) => assert.throws(() => restoreGenerated({ [question.id]: value }), pattern)
  reject({ ...snapshot, snapshotVersion: 1 }, /版本/)
  reject({ ...snapshot, templateVersion: question.templateVersion! + 1 }, /模板版本/)
  reject({ ...snapshot, contentHash: '0'.repeat(64) }, /哈希/)
  reject({ ...snapshot, contentHash: 'not-a-hash' }, /完整性/)
  reject({ ...snapshot, parameters: { ...snapshot.parameters, extra: 2 } }, /参数/)
  reject({ ...snapshot, parameters: { ...snapshot.parameters, n: 4.5 } }, /参数/)
  reject({ ...snapshot, parameters: { ...snapshot.parameters, n: 6 } })
  reject({ ...snapshot, templateId: 'missing-template' }, /参数不合法/)
  reject({ ...snapshot, textbook: '' }, /教材/)
  reject({ ...snapshot, textbook: 'pku' }, /哈希/)
  reject({ ...snapshot, kind: 'truefalse' }, /题型/)
  reject({ ...snapshot, difficulty: 'exam' }, /哈希/)
  const legacy = { ...snapshot }
  delete legacy.snapshotVersion
  delete legacy.templateVersion
  delete legacy.contentHash
  assert.throws(() => restoreGenerated({ [question.id]: { ...legacy, parameters: { ...legacy.parameters, n: 6 } } }), /编号/)
  reject({ ...snapshot, stem: 'return fetch("/steal")' }, /字段/)
  reject({ ...snapshot, parameters: null }, /不完整/)
  let invalid = 0
  assert.deepEqual(restoreGenerated({ [question.id]: { ...snapshot, contentHash: '0'.repeat(64) } }, () => { invalid++ }), [])
  assert.equal(invalid, 1)
  assert.equal(restoreGenerated({ [question.id]: generatedSnapshot(question) }, () => { invalid++ }).length, 1)
  assert.equal(invalid, 1)

  const open = generateOpenQuestion('open-limit-param-v1', { a: 1, b: 2 }, 'dut')
  const openSnapshot = generatedSnapshot(open)
  assert.throws(() => restoreGenerated({ [open.id]: { ...openSnapshot, parameters: { a: 1, b: 2, n: 1.5 } } }), /参数/)
  assert.throws(() => restoreGenerated({ [open.id]: { ...openSnapshot, difficulty: 'exam' } }), /难度/)
  assert.throws(() => restoreGenerated({ [open.id]: { ...openSnapshot, textbook: 'pku' } }), /哈希/)
  const openLegacy = { ...openSnapshot }
  delete openLegacy.snapshotVersion
  delete openLegacy.templateVersion
  delete openLegacy.contentHash
  assert.throws(() => restoreGenerated({ [open.id]: { ...openLegacy, difficulty: 'exam' } }), /难度/)
})

test('C.1.1 dynamic registration is idempotent only for identical content', () => {
  const question = generateQuestion('sequence-v1', 'intermediate', { a: 2, b: 3, c: 4, n: 4 }, 'dut', 'choice', 1)
  registerGenerated([question])
  registerGenerated([question])
  assert.equal(QUIZ_QUESTION_BY_ID.get(question.id), question)
  assert.throws(() => registerGenerated([{ ...question, stem: 'tampered' }]), /内容冲突/)
  registerGenerated([question])
  assert.equal(QUIZ_QUESTION_BY_ID.get(question.id), question)
})
