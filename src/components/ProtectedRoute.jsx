import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { AuthLoading } from './AuthLoading'

export function ProtectedRoute() {
  const { user, loading } = useAuth()

  if (loading) return <AuthLoading />

  return user ? <Outlet /> : <Navigate to="/login" replace />
}
