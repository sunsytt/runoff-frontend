import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { listParcels, deleteParcel } from '@/api/parcels'
import { useAuth } from '@/context/AuthContext'
import { formatArea } from '@/utils/geo'

export default function Parcels() {
  const { can } = useAuth()
  const [parcels, setParcels] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    listParcels()
      .then(setParcels)
      .finally(() => setLoading(false))
  }, [])

  const handleDelete = async (id) => {
    if (!window.confirm('¿Eliminar esta parcela y sus simulaciones?')) return
    await deleteParcel(id)
    setParcels((prev) => prev.filter((p) => p.id !== id))
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Parcelas</h1>
        {can('parcel:write') && (
          <Link to="/parcels/new" className="button primary">
            Nueva parcela
          </Link>
        )}
      </div>

      {loading && <p>Cargando…</p>}
      {!loading && parcels.length === 0 && <p>Aún no hay parcelas.{can('parcel:write') ? ' Crea la primera.' : ''}</p>}

      <ul className="parcel-list">
        {parcels.map((p) => (
          <li key={p.id}>
            <Link to={`/parcels/${p.id}`}>
              <strong>{p.name}</strong>
              <span>{formatArea(p.areaM2)}</span>
            </Link>
            {can('parcel:write') && (
              <button type="button" onClick={() => handleDelete(p.id)}>
                Eliminar
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
