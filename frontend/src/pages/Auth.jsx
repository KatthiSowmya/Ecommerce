import { useState } from 'react'
import { authApi, setTokens } from '../api.js'

export default function Auth() {
  const [loginForm, setLoginForm] = useState({ email: '', password: '' })
  const [registerForm, setRegisterForm] = useState({ full_name: '', email: '', phone: '', role: 'buyer', password: '' })
  const [message, setMessage] = useState('')

  const login = async () => {
    try {
      const data = await authApi.login(loginForm.email, loginForm.password)
      setTokens(data)
      const me = await authApi.me()
      localStorage.setItem('user', JSON.stringify(me))
      setMessage('Logged in')
    } catch (err) {
      setMessage(err.message)
    }
  }

  const register = async () => {
    try {
      await authApi.register(registerForm)
      setMessage('Registered. Now login.')
    } catch (err) {
      setMessage(err.message)
    }
  }

  return (
    <div className="grid grid-2">
      <div className="card">
        <div className="section-title">Login</div>
        <div style={{ display: 'grid', gap: '0.8rem', marginTop: '1rem' }}>
          <input placeholder="Email" value={loginForm.email} onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })} />
          <input placeholder="Password" type="password" value={loginForm.password} onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })} />
          <button className="btn accent" onClick={login}>Login</button>
        </div>
      </div>
      <div className="card">
        <div className="section-title">Register</div>
        <div style={{ display: 'grid', gap: '0.8rem', marginTop: '1rem' }}>
          <input placeholder="Full name" value={registerForm.full_name} onChange={(e) => setRegisterForm({ ...registerForm, full_name: e.target.value })} />
          <input placeholder="Email" value={registerForm.email} onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })} />
          <input placeholder="Phone" value={registerForm.phone} onChange={(e) => setRegisterForm({ ...registerForm, phone: e.target.value })} />
          <select value={registerForm.role} onChange={(e) => setRegisterForm({ ...registerForm, role: e.target.value })}>
            <option value="buyer">Buyer</option>
            <option value="seller">Seller</option>
            <option value="delivery">Delivery</option>
          </select>
          <input placeholder="Password" type="password" value={registerForm.password} onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })} />
          <button className="btn" onClick={register}>Create account</button>
        </div>
      </div>
      {message && <div style={{ marginTop: '1rem' }}>{message}</div>}
    </div>
  )
}