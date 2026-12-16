import { Navigate } from 'react-router-dom'
import { getStoredAuth } from '../services/authService'

function ProtectedRoute({ allowedRoles, children }) {
  const { isAuthenticated, user } = getStoredAuth()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (allowedRoles?.length && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/login" replace />
  }

  return children
}

export default ProtectedRoute
