import { useState } from 'react'
import api from '../services/mockApi'
import './Login.css'

function Login({ setUser }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await api.post('/api/login', { username, password })
      
      if (response.data.success) {
        setUser(response.data.user)
      } else {
        setError(response.data.message || 'Invalid credentials')
      }
    } catch (err) {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>🛒 AI E-Commerce</h1>
        <p className="subtitle">Welcome back! Please login to continue</p>
        
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          
          {error && <div className="error-message">{error}</div>}
          
          <button type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="demo-info">
          <p><strong>Demo Accounts:</strong></p>
          <p>🏪 Seller: <code>seller1</code> / <code>pass123</code></p>
          <p>🛍️ Buyer: <code>buyer1</code> / <code>pass123</code></p>
          <p>🚚 Delivery: <code>delivery1</code> / <code>pass123</code></p>
        </div>
      </div>
    </div>
  )
}

export default Login
