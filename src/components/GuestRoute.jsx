import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { AuthLoading } from './AuthLoading'

export function GuestRoute() {
  const { user, loading } = useAuth()

  if (loading) return <AuthLoading />

  return user ? <Navigate to="/app" replace /> : <Outlet />
}
