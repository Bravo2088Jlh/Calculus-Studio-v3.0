import type {
  Course,
  ExamPaper,
  Example,
  Exercise,
  KnowledgeCard,
  LearningRecord,
  StudyProgress,
  UniversityId,
  WrongQuestion,
} from '@/types'

/**
 * 内容服务接口 —— 课程、知识卡片、例题、习题、试卷的统一读取入口。
 *
 * 当前阶段返回空集合：教材内容尚未导入，页面以空状态呈现。
 * 后续接入 Supabase / PostgreSQL 时，实现此接口并按 universityId
 * 严格隔离三个教材版本的数据，替换下方 stub 即可。
 */
export interface ContentService {
  listCourses(universityId: UniversityId): Promise<Course[]>
  listKnowledgeCards(universityId: UniversityId, chapterId?: string): Promise<KnowledgeCard[]>
  listExamples(universityId: UniversityId, chapterId?: string): Promise<Example[]>
  listExercises(universityId: UniversityId, chapterId?: string): Promise<Exercise[]>
  listExamPapers(universityId: UniversityId): Promise<ExamPaper[]>
}

export const contentService: ContentService = {
  async listCourses() {
    return []
  },
  async listKnowledgeCards() {
    return []
  },
  async listExamples() {
    return []
  },
  async listExercises() {
    return []
  },
  async listExamPapers() {
    return []
  },
}

/**
 * 学习记录服务接口 —— 进度、最近访问、错题本。
 * 依赖登录态；当前阶段返回空集合，页面展示登录引导。
 */
export interface LearningService {
  listRecent(userId: string, limit?: number): Promise<LearningRecord[]>
  listProgress(userId: string): Promise<StudyProgress[]>
  listWrongQuestions(userId: string): Promise<WrongQuestion[]>
}

export const learningService: LearningService = {
  async listRecent() {
    return []
  },
  async listProgress() {
    return []
  },
  async listWrongQuestions() {
    return []
  },
}