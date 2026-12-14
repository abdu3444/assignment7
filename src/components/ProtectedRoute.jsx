import { Navigate, useLocation } from 'react-router'
import { useAuth } from '../context/AuthContext.jsx'

// Shows the page only for a signed-in user; otherwise goes to /login and
// remembers where the user wanted to go (location.state.from)
function ProtectedRoute({ children }) {
  const { user } = useAuth()
  const location = useLocation()

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }
  return children
}

export default ProtectedRoute
