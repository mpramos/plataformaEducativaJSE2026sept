import { Navigate, Route, Routes } from 'react-router-dom'
import { AuthLoading } from './components/AuthLoading'
import { GuestRoute } from './components/GuestRoute'
import { ProtectedRoute } from './components/ProtectedRoute'
import { useAuth } from './hooks/useAuth'
import { Login } from './pages/Login'
import { PrivateApp } from './pages/PrivateApp'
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
        <Route path="/app" element={<PrivateApp />} />
      </Route>

      <Route path="/" element={<HomeRedirect />} />
      <Route path="*" element={<HomeRedirect />} />
    </Routes>
  )
}

export default App
