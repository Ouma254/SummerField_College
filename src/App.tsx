
import { Routes, Route } from 'react-router-dom'

import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import AcademicsPage from './pages/AcademicsPage'
import ProgrammeDetailsPage from './pages/ProgrammeDetailsPage'
import AdmissionsPage from './pages/AdmissionsPage'
import StudentLifePage from './pages/StudentLifePage'
import NewsPage from './pages/NewsPage'
import NewsDetailsPage from './pages/NewsDetailsPage'
import ContactPage from './pages/ContactPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/academics" element={<AcademicsPage />} />
      <Route path="/academics/:slug" element={<ProgrammeDetailsPage />} />
      <Route path="/admissions" element={<AdmissionsPage />} />
      <Route path="/student-life" element={<StudentLifePage />} />
      <Route path="/news" element={<NewsPage />} />
      <Route path="/news/:slug" element={<NewsDetailsPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App
