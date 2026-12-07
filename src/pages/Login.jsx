import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { DEMO_USERS } from '@/mocks/mockApi'
import { USE_MOCKS } from '@/config'
import { ROLES } from '@/utils/roles'

export default function Login() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (user) return <Navigate to="/" replace />

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await login(email, password)
      navigate('/')
    } catch {
      setError('Correo o contraseña incorrectos.')
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <h1>💧 Escurrimiento superficial</h1>
        <p className="muted">Inicia sesión para continuar</p>
        <label className="field">
          <span>Correo</span>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label className="field">
          <span>Contraseña</span>
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit" className="primary" disabled={loading}>
          {loading ? 'Entrando…' : 'Entrar'}
        </button>

        {USE_MOCKS && (
          <div className="demo-users">
            <small className="muted">Cuentas de demostración (clic para llenar):</small>
            {DEMO_USERS.map((u) => (
              <button
                key={u.id}
                type="button"
                onClick={() => {
                  setEmail(u.email)
                  setPassword(u.password)
                }}
              >
                {ROLES[u.role]} — {u.email}
              </button>
            ))}
          </div>
        )}
      </form>
    </div>
  )
}
