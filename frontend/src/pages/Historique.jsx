import React, { useEffect, useState } from 'react'
import Layout from '../components/Layout.jsx'
import Topbar from '../components/Topbar.jsx'
import api from '../api/axios.js'
import { StatutBadge, PrioriteBadge } from '../components/Badges.jsx'
import { formatDate } from '../utils.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function Historique() {
  const [plaintes, setPlaintes] = useState([])
  const [loading, setLoading] = useState(true)
  const { isStaff } = useAuth()

  useEffect(() => {
    api.get('/historique').then((res) => setPlaintes(res.data)).finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <Layout>
        <div className="d-flex justify-content-center py-5">
          <div className="spinner-border text-primary"></div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <Topbar title="Historique" />

      {plaintes.length === 0 && (
        <div className="alert alert-secondary">Aucun historique disponible.</div>
      )}

      {plaintes.map((p) => (
        <div className="card mb-3" key={p.id}>
          <div className="card-header d-flex justify-content-between align-items-center">
            <span className="fw-semibold">#{p.id} — {p.titre}{isStaff ? ` (${p.citoyen.fullName})` : ''}</span>
            <div className="d-flex gap-2">
              <PrioriteBadge value={p.priorite} />
              <StatutBadge value={p.statut} />
            </div>
          </div>
          <ul className="list-group list-group-flush">
            <li className="list-group-item small text-muted">
              Plainte soumise le {formatDate(p.dateSoumission)}
            </li>
            {p.actions.map((a) => (
              <li key={a.id} className="list-group-item small">
                <span className="text-muted">{formatDate(a.date)} — {a.auteurFullName} : </span>
                {a.description}
              </li>
            ))}
            {p.actions.length === 0 && (
              <li className="list-group-item small text-muted">Aucune action enregistrée.</li>
            )}
          </ul>
        </div>
      ))}
    </Layout>
  )
}
