import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/layout/PageHeader'
import { MathText } from '@/components/ui/MathText'
import { SectionEmphasisBadge } from '@/components/ui/SectionEmphasisBadge'
import { orderedUniversities } from '@/data/universities'
import { COURSES } from '@/data/courses'
import { sectionOptionLabel } from '@/data/sectionEmphasis'
import { exercisesForSection } from '@/data/exercises'
import { crossProblemsForSection } from '@/data/crossProblems'
import { canGuideExercise, canGuideProblem, solverPathFor } from '@/services/solverBridge'
import { useApp } from '@/context/AppContext'

function buildDirectory(preferred: string | null | undefined) {
  return orderedUniversities(preferred).map(book => ({
    ...book,
    chapters: COURSES[book.id].chapters.map(chapter => ({
      ...chapter,
      sections: chapter.sections.map(section => ({
        ...section,
        questions: [
          ...exercisesForSection(section.id).filter(canGuideExercise),
          ...crossProblemsForSection(section.id).filter(canGuideProblem),
        ],
      })).filter(section => section.questions.length),
    })).filter(chapter => chapter.sections.length),
  })).filter(book => book.chapters.length)
}

export function SolverDirectory() {
  const { prefs } = useApp()
  const books = useMemo(() => buildDirectory(prefs.defaultUniversity), [prefs.defaultUniversity])
  const [params, setParams] = useSearchParams()
  const book = books.find(item => item.id === params.get('book'))
  const chapter = book?.chapters.find(item => item.id === params.get('chapter'))
  const section = chapter?.sections.find(item => item.id === params.get('section'))
  const fields = [
    { key: 'book', label: '教材', value: book?.id, options: books.map(b => [b.id, b.name]) },
    { key: 'chapter', label: '章', value: chapter?.id, options: book?.chapters.map(c => [c.id, `第${c.number}章　${c.title}`]) },
    { key: 'section', label: '小节', value: section?.id, options: chapter?.sections.map(s => [s.id, sectionOptionLabel(book!.id, s.id, `${s.number}　${s.title}`)]) },
  ]
  return (
    <PageContainer>
      <PageHeader title="引导解题" description="选择教材、章和小节，进入原题的逐步推导。" />
      <div className="cs-card grid gap-4 p-5 md:grid-cols-3">
        {fields.map((field, index) => (
          <label key={field.key} className="grid min-w-0 gap-2 text-sm font-medium text-ink">
            {field.label}
            <select className="cs-focus w-full rounded-lg border border-line bg-paper p-3 disabled:opacity-50"
              disabled={!field.options} value={field.value ?? ''} onChange={event => {
                const next = new URLSearchParams(params)
                for (const child of fields.slice(index)) next.delete(child.key)
                if (event.target.value) next.set(field.key, event.target.value)
                setParams(next, { replace: true })
              }}>
              <option value="">选择{field.label}</option>
              {field.options?.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
            </select>
          </label>
        ))}
      </div>
      {section && <section className="mt-6">
        <h2 className="mb-3 flex flex-wrap items-center gap-2 text-lg font-semibold text-ink">
          {section.title} · {section.questions.length} 题
          <SectionEmphasisBadge universityId={book?.id} sectionId={section.id} />
        </h2>
        <ul className="cs-card divide-y divide-line">
          {section.questions.map(q => <li key={q.id}>
            <Link to={solverPathFor(q.id)} className="cs-focus flex items-center justify-between gap-4 p-4 hover:bg-accent-50">
              <span className="min-w-0 overflow-x-auto"><MathText text={q.stem} /></span>
              <ChevronRight size={18} className="shrink-0 text-accent" aria-hidden />
            </Link>
          </li>)}
        </ul>
      </section>}
    </PageContainer>
  )
}
