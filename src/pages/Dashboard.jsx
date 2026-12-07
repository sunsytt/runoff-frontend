import { Link } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import useAsync from '@/hooks/useAsync'
import { listParcels } from '@/api/parcels'
import { ROLES } from '@/utils/roles'
import { formatArea } from '@/utils/geo'

export default function Dashboard() {
  const { user, can } = useAuth()
  const { data: parcels, loading } = useAsync(listParcels, [])
  const totalM2 = (parcels ?? []).reduce((sum, p) => sum + p.areaM2, 0)

  return (
    <div className="page">
      <h1>Hola, {user.name}</h1>
      <p className="muted">Rol: {ROLES[user.role]}</p>

      <div className="cards">
        <div className="info-box">
          <strong>Parcelas registradas</strong>
          <span>{loading ? '…' : parcels.length}</span>
        </div>
        <div className="info-box">
          <strong>Superficie total</strong>
          <span>{loading ? '…' : formatArea(totalM2)}</span>
        </div>
      </div>

      <div className="page-header">
        <h2>Accesos rápidos</h2>
      </div>
      <div className="quick-links">
        <Link to="/parcels" className="button">Ver parcelas</Link>
        {can('parcel:write') && (
          <Link to="/parcels/new" className="button primary">Nueva parcela</Link>
        )}
      </div>
    </div>
  )
}
