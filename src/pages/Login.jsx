import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { DEMO_USERS } from '@/mocks/mockApi'
import { USE_MOCKS } from '@/config'
import { ROLES } from '@/utils/roles'
import Logo from '@/components/ui/Logo'
import TopoLines from '@/components/ui/TopoLines'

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
      <TopoLines />
      <div className="login-content">
        <Logo light />
        <h1>
          Entiende el agua <strong>de tus terrenos.</strong>
        </h1>

        <form className="login-card" onSubmit={handleSubmit}>
          <label className="field">
            <span>Correo</span>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label className="field">
            <span>Contraseña</span>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
          </label>
          {error && <p className="error">{error}</p>}
          <button type="submit" className="primary big" disabled={loading}>
            {loading ? 'Entrando…' : 'Entrar'}
          </button>
        </form>

        {USE_MOCKS && (
          <div className="demo-users">
            <small>Cuentas de demostración:</small>
            <div className="chips">
              {DEMO_USERS.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  className="chip"
                  onClick={() => {
                    setEmail(u.email)
                    setPassword(u.password)
                  }}
                >
                  {ROLES[u.role]}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
