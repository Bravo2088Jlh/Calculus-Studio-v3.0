import { ch7 } from './ch7'
import { ch8 } from './ch8'
import { ch9 } from './ch9'
import { ch10 } from './ch10'
import type { CourseChapter } from '../types'

/**
 * 下册按高教社《高等数学》（大连理工大学数学科学学院 编，ISBN 978-7-04-057356-5）
 * 目录编号：第5章无穷级数、第6章向量代数与空间解析几何、第7章多元函数微分学及其应用、
 * 第8章多元数量值函数积分学及其应用、第9章向量值函数的曲线积分与曲面积分。
 *
 * 章节与小节 ID 仍沿用课件转写时的旧编号（dut-ch10 / dut-9-4 等），
 * 使已有学习进度、错题本、试卷记录与云同步数据无需迁移。
 */
interface ChapterSlice {
  id: string
  number: number
  title: string
  subtitle: string
  from: CourseChapter
  /** 缺省取来源章节的全部小节；给出时按此顺序取子集。 */
  sectionIds?: readonly string[]
}

const SLICES: ChapterSlice[] = [
  {
    id: 'dut-ch10',
    number: 5,
    title: '无穷级数',
    subtitle: ch10.subtitle,
    from: ch10,
  },
  {
    id: 'dut-ch7',
    number: 6,
    title: '向量代数与空间解析几何',
    subtitle: ch7.subtitle,
    from: ch7,
  },
  {
    id: 'dut-ch8',
    number: 7,
    title: '多元函数微分学及其应用',
    subtitle: ch8.subtitle,
    from: ch8,
  },
  {
    id: 'dut-ch9',
    number: 8,
    title: '多元数量值函数积分学及其应用',
    subtitle: '把定积分的“分割、近似、求和、取极限”推广到平面区域、空间区域、曲线与曲面上，建立二重积分、三重积分与第一型曲线积分、第一型曲面积分的概念与计算',
    from: ch9,
    sectionIds: ['dut-9-1', 'dut-9-2', 'dut-9-3', 'dut-9-4', 'dut-9-7'],
  },
  {
    id: 'dut-ch9-vector',
    number: 9,
    title: '向量值函数的曲线积分与曲面积分',
    subtitle: '在有向曲线与有向曲面上积分向量值函数，掌握第二型曲线积分、第二型曲面积分的计算，以及联系它们的格林公式、高斯公式与斯托克斯公式',
    from: ch9,
    sectionIds: ['dut-9-5', 'dut-9-6', 'dut-9-8', 'dut-9-9'],
  },
]

export const lowerVolumeChapters: CourseChapter[] = SLICES.map((slice) => {
  const picked = slice.sectionIds
    ? slice.sectionIds.map((id) => {
        const section = slice.from.sections.find((s) => s.id === id)
        if (!section) throw new Error(`大工下册重编号：找不到小节 ${id}`)
        return section
      })
    : slice.from.sections
  return {
    id: slice.id,
    number: slice.number,
    title: slice.title,
    subtitle: slice.subtitle,
    sections: picked.map((section, index) => ({
      ...section,
      chapterId: slice.id,
      number: `${slice.number}.${index + 1}`,
    })),
  }
})