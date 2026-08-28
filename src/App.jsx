import { Navigate, Route, Routes } from 'react-router-dom'
import { AuthLoading } from './components/AuthLoading'
import { GuestRoute } from './components/GuestRoute'
import { ProtectedRoute } from './components/ProtectedRoute'
import { useAuth } from './hooks/useAuth'
import { AppLayout } from './layouts/AppLayout'
import { CourseDetail } from './pages/CourseDetail'
import { Courses } from './pages/Courses'
import { DashboardPlaceholder } from './pages/DashboardPlaceholder'
import { LessonDetail } from './pages/LessonDetail'
import { Login } from './pages/Login'
import { ProfilePlaceholder } from './pages/ProfilePlaceholder'
import { ProgressPlaceholder } from './pages/ProgressPlaceholder'
import { Register } from './pages/Register'

function HomeRedirect() {
  const { user, loading } = useAuth()

  if (loading) return <AuthLoading />

  return <Navigate to={user ? '/app' : '/login'} replace />
}

function App() {
  return (
    <Routes>
      <Route element={<GuestRoute />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<DashboardPlaceholder />} />
          <Route path="courses" element={<Courses />} />
          <Route path="courses/:courseId" element={<CourseDetail />} />
          <Route path="lessons/:lessonId" element={<LessonDetail />} />
          <Route path="progress" element={<ProgressPlaceholder />} />
          <Route path="profile" element={<ProfilePlaceholder />} />
        </Route>
      </Route>

      <Route path="/" element={<HomeRedirect />} />
      <Route path="*" element={<HomeRedirect />} />
    </Routes>
  )
}

export default App
