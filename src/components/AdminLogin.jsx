import { useState } from 'react'

// Demo credentials (no backend)
const ADMIN_USER = 'admin'
const ADMIN_PASS = 'admin123'

function AdminLogin({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!username.trim() || !password.trim()) {
      setError('Please enter username and password.')
      return
    }
    if (username.trim() === ADMIN_USER && password === ADMIN_PASS) {
      onLogin()
    } else {
      setError('Invalid username or password.')
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header">
          <span className="login-icon">🎓</span>
          <h1>CampusFlow</h1>
          <p>Admin Login</p>
        </div>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              autoComplete="username"
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              autoComplete="current-password"
            />
          </div>
          {error && <div className="login-error">{error}</div>}
          <button type="submit" className="btn btn-primary btn-login">
            Sign In
          </button>
        </form>
        <p className="login-hint">Demo: admin / admin123</p>
      </div>
    </div>
  )
}

export default AdminLogin
