import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { login } from '../api/authApi.js'
import { useAuth } from '../context/AuthContext.jsx'

function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const { logIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  // the page the user tried to open before being sent here
  const from = location.state?.from?.pathname
    ? location.state.from.pathname + (location.state.from.search ?? '')
    : '/'

  async function handleSubmit(event) {
    event.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const user = await login(username, password)
      logIn(user)
      navigate(from, { replace: true })  // the login page does not stay in history
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  return (
    <section className="login">
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Username
          <input value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
        </label>
        <button type="submit" disabled={loading}>
          {loading ? 'Signing in...' : 'Sign in'}
        </button>
        {error && <p className="error">{error}</p>}
      </form>
    </section>
  )
}

export default Login
