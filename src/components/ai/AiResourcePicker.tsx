import { useMemo, useState } from 'react'
import { Paperclip } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { FilterSelect } from '@/components/ui/FilterSelect'
import { UNIVERSITIES, getUniversity } from '@/data/universities'
import { getCourse } from '@/data/courses'
import { exercisesForSection } from '@/data/exercises'
import { aiStore, useAi } from '@/services/ai'
import type { AiReference } from '@/services/ai'
import { cardReference, exerciseReference, exampleReference } from '@/services/aiReference'

interface Choice {
  value: string
  label: string
  build: () => AiReference
}

/** 不离开 AI 导师页也能引用站内资源：教材 → 小节 → 卡片/例题/练习，全部来自真实索引。 */
export function AiResourcePicker() {
  const { reference } = useAi()
  const [universityId, setUniversityId] = useState<string>(UNIVERSITIES[0].id)
  const [sectionId, setSectionId] = useState('')
  const [resourceId, setResourceId] = useState('')

  const course = getCourse(universityId)
  const sectionOptions = useMemo(
    () => course?.chapters.flatMap((chapter) => chapter.sections.map((section) => ({
      value: section.id,
      label: `第${chapter.number}章 ${chapter.title} · ${section.number} ${section.title}`,
    }))) ?? [],
    [course],
  )
  const activeSection = sectionOptions.some((s) => s.value === sectionId) ? sectionId : sectionOptions[0]?.value ?? ''

  const resourceOptions = useMemo<Choice[]>(() => {
    const section = course?.sections.find((s) => s.id === activeSection)
    if (!section) return []
    const cards = section.cards.map((card) => ({
      value: `card:${card.id}`,
      label: `知识卡片 · ${card.title}`,
      build: () => cardReference(universityId, card),
    }))
    const examples = section.examples.map((example, index) => ({
      value: `example:${example.id}`,
      label: `课堂例题 · ${example.label || `例 ${index + 1}`}`,
      build: () => exampleReference(universityId, example),
    }))
    const exercises = exercisesForSection(activeSection).map((ex, index) => ({
      value: `exercise:${ex.id}`,
      label: `课后练习 ${index + 1} · ${ex.difficulty}`,
      build: () => exerciseReference(universityId, ex),
    }))
    return [...cards, ...examples, ...exercises]
  }, [course, activeSection, universityId])

  const active = resourceOptions.find((r) => r.value === resourceId) ?? resourceOptions[0]

  return (
    <div className="space-y-2.5 rounded-[10px] border border-line bg-paper-raised p-3.5">
      <p className="text-[14px] font-semibold text-ink">引用站内资源</p>
      <FilterSelect
        label="教材版本"
        value={universityId}
        onChange={(value) => { setUniversityId(value); setSectionId(''); setResourceId('') }}
        options={UNIVERSITIES.map((u) => ({ value: u.id, label: `${u.shortName}${u.textbook}` }))}
      />
      <FilterSelect
        label="小节"
        value={activeSection}
        onChange={(value) => { setSectionId(value); setResourceId('') }}
        options={sectionOptions}
      />
      <FilterSelect
        label="资源"
        value={active?.value ?? ''}
        onChange={setResourceId}
        options={resourceOptions.length ? resourceOptions : [{ value: '', label: '该小节暂无可引用资源' }]}
      />
      <Button
        size="sm"
        variant="secondary"
        disabled={!active}
        className="w-full"
        onClick={() => { if (active) aiStore.setReference(active.build()) }}
      >
        <Paperclip size={14} /> {reference ? '更换为该资源引用' : '引用该资源'}
      </Button>
      <p className="text-[12px] leading-relaxed text-ink-faint">
        当前选择：{getUniversity(universityId)?.shortName ?? ''}。引用只携带该资源本身的题干、公式与知识点，不会上传整章内容。
      </p>
    </div>
  )
}
