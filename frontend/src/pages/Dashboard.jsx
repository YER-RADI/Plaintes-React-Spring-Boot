import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout.jsx'
import Topbar from '../components/Topbar.jsx'
import api from '../api/axios.js'
import { StatutBadge, PrioriteBadge } from '../components/Badges.jsx'
import { truncate, formatDate } from '../utils.js'

const CARD_STYLES = [
  'linear-gradient(135deg,#1a56db,#1e40af)',
  'linear-gradient(135deg,#f59e0b,#d97706)',
  'linear-gradient(135deg,#10b981,#059669)',
  'linear-gradient(135deg,#ef4444,#dc2626)',
]

export default function Dashboard() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/dashboard').then((res) => setData(res.data)).finally(() => setLoading(false))
  }, [])

  if (loading || !data) {
    return (
      <Layout>
        <div className="d-flex justify-content-center py-5">
          <div className="spinner-border text-primary"></div>
        </div>
      </Layout>
    )
  }

  const isCitoyen = data.role === 'citoyen'
  const stats = data.stats

  const cards = isCitoyen
    ? [
        { label: 'Total des plaintes', value: stats.total, icon: 'bi-clipboard-data' },
        { label: 'En cours', value: stats.enCours, icon: 'bi-hourglass-split' },
        { label: 'Résolues', value: stats.resolues, icon: 'bi-check-circle' },
        { label: 'Fermées', value: stats.fermees, icon: 'bi-archive' },
      ]
    : [
        { label: 'Total des plaintes', value: stats.total, icon: 'bi-clipboard-data' },
        { label: 'En cours', value: stats.enCours, icon: 'bi-hourglass-split' },
        { label: 'Résolues', value: stats.resolues, icon: 'bi-check-circle' },
        { label: 'Urgentes', value: stats.urgentes, icon: 'bi-exclamation-triangle' },
      ]

  return (
    <Layout>
      <Topbar title="Tableau de bord" />

      <div className="row g-3 mb-4">
        {cards.map((c, i) => (
          <div className="col-sm-6 col-xl-3" key={c.label}>
            <div className="stat-card" style={{ background: CARD_STYLES[i % CARD_STYLES.length] }}>
              <div className="h3 fw-bold">{c.value}</div>
              <div className="small opacity-75">{c.label}</div>
              <i className={`bi ${c.icon} stat-icon`}></i>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="card">
            <div className="card-header d-flex justify-content-between align-items-center">
              <span className="fw-semibold">Plaintes récentes</span>
              <Link to="/plaintes" className="btn btn-sm btn-outline-primary">Tout voir</Link>
            </div>
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>Titre</th>
                    {!isCitoyen && <th>Citoyen</th>}
                    <th>Priorité</th>
                    <th>Statut</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {data.plaintes.length === 0 && (
                    <tr><td colSpan={isCitoyen ? 5 : 6} className="text-center text-muted py-4">Aucune plainte.</td></tr>
                  )}
                  {data.plaintes.map((p) => (
                    <tr key={p.id}>
                      <td className="text-muted small">#{p.id}</td>
                      <td className="fw-semibold">{truncate(p.titre, 35)}</td>
                      {!isCitoyen && <td>{p.citoyen.fullName}</td>}
                      <td><PrioriteBadge value={p.priorite} /></td>
                      <td><StatutBadge value={p.statut} /></td>
                      <td><Link to={`/plaintes/${p.id}`} className="btn btn-sm btn-outline-primary">Voir</Link></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          {!isCitoyen && (
            <div className="card">
              <div className="card-header fw-semibold">Plaintes par catégorie</div>
              <ul className="list-group list-group-flush">
                {(data.parCategorie || []).length === 0 && (
                  <li className="list-group-item text-muted text-center">Aucune catégorie</li>
                )}
                {(data.parCategorie || []).map((cat) => (
                  <li key={cat.id} className="list-group-item d-flex justify-content-between align-items-center">
                    {cat.nom}
                    <span className="badge bg-primary rounded-pill">{cat.nbPlaintes}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {data.notifications && data.notifications.length > 0 && (
            <div className="card mt-3">
              <div className="card-header fw-semibold"><i className="bi bi-bell me-1"></i>Notifications</div>
              <ul className="list-group list-group-flush">
                {data.notifications.slice(0, 4).map((n) => (
                  <li key={n.id} className="list-group-item small">
                    <div className="text-muted">{formatDate(n.date)}</div>
                    {truncate(n.message, 60)}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </Layout>
  )
}
