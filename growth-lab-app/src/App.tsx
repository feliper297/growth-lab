import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import { Layout } from './components/Layout'
import { TodayPage } from './pages/TodayPage'
import { StartCyclePage } from './pages/StartCyclePage'
import { BaselinePage } from './pages/BaselinePage'
import { StudyPage } from './pages/StudyPage'
import { EvidencePage } from './pages/EvidencePage'
import { CheckinPage } from './pages/CheckinPage'
import { FeedbackPage } from './pages/FeedbackPage'
import { TutorPage } from './pages/TutorPage'
import { WeekTrailPage } from './pages/WeekTrailPage'
import { HistoryPage } from './pages/HistoryPage'

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<TodayPage />} />
            <Route path="cycle/new" element={<StartCyclePage />} />
            <Route path="baseline" element={<BaselinePage />} />
            <Route path="week/:weekId" element={<WeekTrailPage />} />
            <Route path="study" element={<StudyPage />} />
            <Route path="evidence" element={<EvidencePage />} />
            <Route path="checkin" element={<CheckinPage />} />
            <Route path="feedback" element={<FeedbackPage />} />
            <Route path="tutor" element={<TutorPage />} />
            <Route path="history" element={<HistoryPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}
