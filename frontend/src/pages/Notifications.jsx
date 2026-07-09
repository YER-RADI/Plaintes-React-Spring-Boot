import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout.jsx'
import Topbar from '../components/Topbar.jsx'
import api from '../api/axios.js'
import { formatDate } from '../utils.js'

export default function Notifications() {
  const [notifs, setNotifs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/notifications').then((res) => setNotifs(res.data)).finally(() => setLoading(false))
  }, [])

  return (
    <Layout>
      <Topbar title="Notifications" />

      <div className="card">
        <ul className="list-group list-group-flush">
          {loading && (
            <li className="list-group-item text-center py-4"><div className="spinner-border spinner-border-sm text-primary"></div></li>
          )}
          {!loading && notifs.length === 0 && (
            <li className="list-group-item text-muted text-center py-4">Aucune notification.</li>
          )}
          {!loading && notifs.map((n) => (
            <li key={n.id} className={`list-group-item ${!n.lue ? 'bg-light' : ''}`}>
              <div className="d-flex justify-content-between">
                <span className="text-muted small">{formatDate(n.date)}</span>
                {!n.lue && <span className="badge bg-primary">Nouveau</span>}
              </div>
              <div className="mb-1">{n.message}</div>
              <Link to={`/plaintes/${n.plainteId}`} className="small">Voir la plainte #{n.plainteId} — {n.plainteTitre}</Link>
            </li>
          ))}
        </ul>
      </div>
    </Layout>
  )
}
