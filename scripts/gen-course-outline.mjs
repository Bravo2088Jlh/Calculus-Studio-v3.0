// 从教材数据生成首页「继续学习」所需的轻量小节索引（标题级元数据，不含卡片/例题）。
// 与 src/data/courses.ts 保持同源，predev/prebuild 时自动重生成。
import { build } from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = process.cwd()
const scratch = path.join(root, '.scratch')
fs.mkdirSync(scratch, { recursive: true })
const entry = path.join(scratch, 'gen-outline-entry.ts')
const outfile = path.join(scratch, 'gen-outline-run.mjs')

fs.writeFileSync(entry, `
import fs from 'node:fs'
import { COURSES } from '@/data/courses'

const sections: Record<string, unknown> = {}
for (const course of Object.values(COURSES)) {
  for (const chapter of course.chapters) {
    for (const section of chapter.sections) {
      sections[section.id] = {
        universityId: course.universityId,
        sectionId: section.id,
        sectionNumber: section.number,
        sectionTitle: section.title,
        chapterId: chapter.id,
        chapterNumber: chapter.number,
        chapterTitle: chapter.title,
      }
    }
  }
}
const sorted = Object.fromEntries(Object.entries(sections).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)))
const body = [
  '// 由 scripts/gen-course-outline.mjs 从 src/data/courses.ts 自动生成，请勿手改。',
  'export interface SectionOutline {',
  '  universityId: string',
  '  sectionId: string',
  '  sectionNumber: string',
  '  sectionTitle: string',
  '  chapterId: string',
  '  chapterNumber: number',
  '  chapterTitle: string',
  '}',
  '',
  'export const SECTION_OUTLINE: Record<string, SectionOutline> = ' + JSON.stringify(sorted, null, 2),
  '',
  'export function findSectionOutline(sectionId: string | undefined): SectionOutline | undefined {',
  '  return sectionId ? SECTION_OUTLINE[sectionId] : undefined',
  '}',
  '',
].join('\\n')
fs.writeFileSync('src/data/courseOutline.generated.ts', body)
console.log('outline sections:', Object.keys(sorted).length)
`)

await build({
  entryPoints: [entry],
  bundle: true,
  platform: 'node',
  format: 'esm',
  outfile,
  alias: { '@': path.join(root, 'src') },
  logLevel: 'silent',
})

await import(pathToFileURL(outfile).href)
