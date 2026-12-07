import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { ROLES } from '@/utils/roles'

export default function AppLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <Link to="/" className="brand">
          💧 Escurrimiento
        </Link>
        <nav>
          <NavLink to="/" end>
            Inicio
          </NavLink>
          <NavLink to="/parcels">Parcelas</NavLink>
        </nav>
        <div className="user-box">
          <span>
            {user?.name} · <em>{ROLES[user?.role]}</em>
          </span>
          <button type="button" onClick={handleLogout}>
            Salir
          </button>
        </div>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  )
}
