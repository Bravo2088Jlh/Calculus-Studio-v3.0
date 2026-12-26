export type UniversityId = 'dlut' | 'tongji' | 'pku'

export interface University {
  id: UniversityId
  name: string
  shortName: string
  city: string
  textbook: string
  textbookEditor: string
  accent: string
  accentSoft: string
  accentSolid: string
  description: string
}

export interface Course {
  id: string
  universityId: UniversityId
  title: string
  edition: string
  volumes: CourseVolume[]
}

export interface CourseVolume {
  id: string
  courseId: string
  title: string
  chapters: Chapter[]
}

export interface Chapter {
  id: string
  volumeId: string
  order: number
  title: string
  sections: Section[]
}

export interface Section {
  id: string
  chapterId: string
  order: number
  title: string
}

export type KnowledgeCardKind = 'concept' | 'theorem' | 'formula' | 'method'

export interface KnowledgeCard {
  id: string
  universityId: UniversityId
  courseId: string
  chapterId: string
  sectionId: string
  kind: KnowledgeCardKind
  title: string
  summary: string
  latex?: string
}

export interface Example {
  id: string
  universityId: UniversityId
  courseId: string
  chapterId: string
  title: string
  source: string
  difficulty: Difficulty
}

export type Difficulty = 'basic' | 'intermediate' | 'advanced'

export interface Exercise {
  id: string
  universityId: UniversityId
  courseId: string
  chapterId: string
  sectionId: string
  title: string
  difficulty: Difficulty
}

export interface WrongQuestion {
  id: string
  userId: string
  exerciseId: string
  universityId: UniversityId
  chapterId: string
  note: string
  reviewCount: number
  mastered: boolean
  createdAt: string
}

export type ExamPaperKind = 'final' | 'past' | 'mock'

export interface ExamPaper {
  id: string
  universityId: UniversityId
  kind: ExamPaperKind
  year: number
  title: string
}

export interface LearningRecord {
  id: string
  userId: string
  universityId: UniversityId
  targetType: 'card' | 'example' | 'exercise' | 'exam'
  targetId: string
  visitedAt: string
}

export interface StudyProgress {
  universityId: UniversityId
  courseId: string
  completedSections: number
  totalSections: number
  exerciseAccuracy: number
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  latex?: string
  createdAt: string
}

export interface UserPreferences {
  defaultUniversity: UniversityId | null
  language: 'zh-CN'
  theme: 'light'
}