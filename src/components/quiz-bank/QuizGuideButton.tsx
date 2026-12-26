import { Compass } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import type { QuizQuestion } from '@/quiz/types'
import { canGuideQuizQuestion, solverPathFor } from '@/services/solverBridge'

export function QuizGuideButton({ question }: { question: QuizQuestion }) {
  if (!canGuideQuizQuestion(question)) return null
  return (
    <Button to={solverPathFor(question.id)} variant="secondary" size="sm">
      <Compass size={14} /> 引导解题
    </Button>
  )
}
