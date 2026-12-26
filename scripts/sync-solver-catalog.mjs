import { buildSync } from 'esbuild'
import { readFileSync, writeFileSync } from 'node:fs'

const source = `
  import { ALL_EXERCISES } from '@/data/exercises'
  import { CROSS_PROBLEMS } from '@/data/crossProblems'
  import { canGuideExercise, canGuideProblem, solverPayloadOfExercise, solverPayloadOfCross } from '@/services/solverBridge'
  export const catalog = [
    ...CROSS_PROBLEMS.filter(canGuideProblem).map(solverPayloadOfCross),
    ...ALL_EXERCISES.filter(canGuideExercise).map(solverPayloadOfExercise),
  ]
`
const compiled = buildSync({
  stdin: { contents: source, resolveDir: process.cwd() },
  tsconfig: 'tsconfig.app.json',
  bundle: true,
  platform: 'node',
  format: 'cjs',
  define: { 'import.meta.env.BASE_URL': '"/"', 'import.meta.env.VITE_GITHUB_PAGES': '""' },
  write: false,
})
const bundled = { exports: {} }
new Function('module', compiled.outputFiles[0].text)(bundled)
const { catalog } = bundled.exports
if (!catalog.length || catalog.some(row => !row) || new Set(catalog.map(row => row.id)).size !== catalog.length) {
  throw new Error('引导题目录含空记录或重复 ID')
}

const file = 'public/solver/calculus-solver.html'
const html = readFileSync(file, 'utf8')
const block = /(<script type="application\/json" id="book-data">)[\s\S]*?(<\/script>)/
if (!block.test(html)) throw new Error('缺少独立求解器的题库数据块')
const json = JSON.stringify(catalog).replaceAll('<', '\\u003c')
const updated = html.replace(block, (_, opening, closing) => opening + json + closing)
if (updated !== html) {
  if (process.argv.includes('--check')) throw new Error('独立求解器题库与课程数据不同步')
  writeFileSync(file, updated)
}
console.log(`引导解题目录已核对，共 ${catalog.length} 题`)
