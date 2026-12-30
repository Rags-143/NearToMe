import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import type { AccountMode } from '../types/account'
import { canUseMode, dashboardPathForMode } from '../utils/accountMode'

interface ProtectedRouteProps {
  requiredMode?: AccountMode
}

export function ProtectedRoute({ requiredMode }: ProtectedRouteProps) {
  const { user, mode } = useAuth()

  if (!user || !mode) {
    return <Navigate to="/login" replace />
  }

  if (requiredMode && !canUseMode(user.capability, requiredMode)) {
    return <Navigate to={dashboardPathForMode(mode)} replace />
  }

  if (requiredMode && mode !== requiredMode) {
    return <Navigate to={dashboardPathForMode(mode)} replace />
  }

  return <Outlet />
}
