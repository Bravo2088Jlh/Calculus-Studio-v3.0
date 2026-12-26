import { lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { routeLoaders } from '@/routes'

const Overview = lazy(routeLoaders.overview)
const Universities = lazy(routeLoaders.universities)
const UniversityDetail = lazy(routeLoaders.universityDetail)
const SectionLearn = lazy(routeLoaders.sectionLearn)
const MyLearning = lazy(routeLoaders.myLearning)
const KnowledgeCards = lazy(routeLoaders.knowledgeCards)
const FormulaReference = lazy(routeLoaders.formulaReference)
const Exercises = lazy(routeLoaders.exercises)
const RandomizedQuiz = lazy(routeLoaders.randomizedQuiz)
const KnowledgeGraph = lazy(routeLoaders.knowledgeGraph)
const Diagnosis = lazy(routeLoaders.diagnosis)
const Lab = lazy(routeLoaders.lab)
const LabDetail = lazy(routeLoaders.labDetail)
const Solver = lazy(routeLoaders.solver)
const WrongQuestions = lazy(routeLoaders.wrongQuestions)
const AiTutor = lazy(routeLoaders.aiTutor)
const Settings = lazy(routeLoaders.settings)
const AuthPage = lazy(routeLoaders.authPage)
const AdminLoginPage = lazy(routeLoaders.adminLoginPage)
const AdminPage = lazy(routeLoaders.adminPage)
const AccountPage = lazy(routeLoaders.accountPage)
const About = lazy(routeLoaders.about)
const NotFound = lazy(routeLoaders.notFound)

export default function App() {
  return (
    <Routes>
      <Route path="admin/login" element={<AdminLoginPage />} />
      <Route path="admin" element={<AdminPage />} />
      <Route element={<AppLayout />}>
        <Route index element={<Overview />} />
        <Route path="universities" element={<Universities />} />
        <Route path="universities/:universityId" element={<UniversityDetail />} />
        <Route path="universities/:universityId/learn/:sectionId" element={<SectionLearn />} />
        <Route path="my-learning" element={<MyLearning />} />
        <Route path="knowledge-graph" element={<KnowledgeGraph />} />
        <Route path="diagnosis" element={<Diagnosis />} />
        <Route path="knowledge-cards" element={<KnowledgeCards />} />
        <Route path="lab" element={<Lab />} />
        <Route path="lab/:labId" element={<LabDetail />} />
        <Route path="solver" element={<Solver />} />
        <Route path="formula-reference" element={<FormulaReference />} />
        <Route path="exercises" element={<Exercises />} />
        <Route path="randomized-quiz" element={<RandomizedQuiz />} />
        <Route path="wrong-questions" element={<WrongQuestions />} />
        <Route path="ai-tutor" element={<AiTutor />} />
        <Route path="settings" element={<Settings />} />
        <Route path="login" element={<AuthPage mode="login" />} />
        <Route path="register" element={<AuthPage mode="register" />} />
        <Route path="account" element={<AccountPage />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
