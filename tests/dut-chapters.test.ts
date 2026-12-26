import test from 'node:test'
import assert from 'node:assert/strict'
import { COURSES } from '@/data/courses'
import { dutChapters } from '@/data/dut'
import { ch1 } from '@/data/dut/ch1'
import { ch2 } from '@/data/dut/ch2'
import { ch3 } from '@/data/dut/ch3'
import { ch4 } from '@/data/dut/ch4'
import { ch7 } from '@/data/dut/ch7'
import { ch8 } from '@/data/dut/ch8'
import { ch9 } from '@/data/dut/ch9'
import { ch10 } from '@/data/dut/ch10'
import { SECTION_CONCEPTS } from '@/data/knowledgeGraphSectionConcepts'
import { EXERCISES } from '@/data/exercises'
import type { CourseChapter } from '@/data/types'

const RAW: CourseChapter[] = [ch1, ch2, ch3, ch4, ch7, ch8, ch9, ch10]

/** 高教社《高等数学》下册官方目录（ISBN 978-7-04-057356-5）。 */
const EXPECTED = [
  { number: 1, title: '函数、极限与连续', ids: ['dut-1-1', 'dut-1-2', 'dut-1-3', 'dut-1-4', 'dut-1-5', 'dut-1-6'] },
  { number: 5, title: '无穷级数', ids: ['dut-10-1', 'dut-10-2', 'dut-10-3', 'dut-10-4', 'dut-10-5', 'dut-10-6'] },
  { number: 6, title: '向量代数与空间解析几何', ids: ['dut-7-1', 'dut-7-2', 'dut-7-3', 'dut-7-4', 'dut-7-5', 'dut-7-6'] },
  { number: 7, title: '多元函数微分学及其应用', ids: ['dut-8-1', 'dut-8-2', 'dut-8-3', 'dut-8-4', 'dut-8-5', 'dut-8-6', 'dut-8-7', 'dut-8-8'] },
  { number: 8, title: '多元数量值函数积分学及其应用', ids: ['dut-9-1', 'dut-9-2', 'dut-9-3', 'dut-9-4', 'dut-9-7'] },
  { number: 9, title: '向量值函数的曲线积分与曲面积分', ids: ['dut-9-5', 'dut-9-6', 'dut-9-8', 'dut-9-9'] },
]

test('大工版章号连续覆盖第1–9章，无缺口', () => {
  assert.deepEqual(dutChapters.map((c) => c.number), [1, 2, 3, 4, 5, 6, 7, 8, 9])
})

test('下册章节标题与小节归属符合主教材目录，小节 ID 保持不变', () => {
  for (const expected of EXPECTED) {
    const chapter = dutChapters.find((c) => c.number === expected.number)
    assert.ok(chapter, `缺少第${expected.number}章`)
    assert.equal(chapter.title, expected.title)
    assert.deepEqual(chapter.sections.map((s) => s.id), expected.ids)
    chapter.sections.forEach((section, index) => {
      assert.equal(section.number, `${expected.number}.${index + 1}`)
      assert.equal(section.chapterId, chapter.id)
    })
  }
})

test('重编号不丢失任何小节、卡片与例题', () => {
  const count = (chapters: CourseChapter[]) => ({
    sections: chapters.reduce((n, c) => n + c.sections.length, 0),
    cards: chapters.reduce((n, c) => n + c.sections.reduce((m, s) => m + s.cards.length, 0), 0),
    examples: chapters.reduce((n, c) => n + c.sections.reduce((m, s) => m + s.examples.length, 0), 0),
  })
  assert.deepEqual(count(dutChapters), count(RAW))
  const rawIds = RAW.flatMap((c) => c.sections.map((s) => s.id)).sort()
  assert.deepEqual(dutChapters.flatMap((c) => c.sections.map((s) => s.id)).sort(), rawIds)
})

test('卡片与例题的 sectionId 仍指向所在小节', () => {
  for (const section of COURSES.dlut.sections) {
    for (const card of section.cards) assert.equal(card.sectionId, section.id, card.id)
    for (const example of section.examples) assert.equal(example.sectionId, section.id, example.id)
  }
})

test('图谱概念与课后练习仍能解析到重编号后的小节', () => {
  const ids = new Set(COURSES.dlut.sections.map((s) => s.id))
  for (const entry of SECTION_CONCEPTS.dlut) {
    assert.ok(ids.has(entry.split(':')[0]), entry)
  }
  for (const exercise of EXERCISES.dlut) {
    assert.ok(ids.has(exercise.sectionId), `${exercise.id} → ${exercise.sectionId}`)
  }
})