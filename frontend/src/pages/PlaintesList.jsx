import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout.jsx'
import Topbar from '../components/Topbar.jsx'
import api from '../api/axios.js'
import { StatutBadge, PrioriteBadge } from '../components/Badges.jsx'
import { STATUT_LABELS, PRIORITE_LABELS, truncate, formatDate } from '../utils.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function PlaintesList() {
  const [plaintes, setPlaintes] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({ statut: '', priorite: '', categorie: '', q: '' })
  const { isStaff } = useAuth()

  const load = () => {
    setLoading(true)
    const params = {}
    if (filters.statut) params.statut = filters.statut
    if (filters.priorite) params.priorite = filters.priorite
    if (filters.categorie) params.categorie = filters.categorie
    if (filters.q) params.q = filters.q
    api.get('/plaintes', { params }).then((res) => setPlaintes(res.data)).finally(() => setLoading(false))
  }

  useEffect(() => {
    api.get('/categories').then((res) => setCategories(res.data))
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleFilterSubmit = (e) => {
    e.preventDefault()
    load()
  }

  return (
    <Layout>
      <Topbar title="Plaintes" />

      <form className="card p-3 mb-4" onSubmit={handleFilterSubmit}>
        <div className="row g-2 align-items-end">
          <div className="col-md-3">
            <label className="form-label small mb-1">Recherche</label>
            <input
              className="form-control"
              placeholder="Titre ou description..."
              value={filters.q}
              onChange={(e) => setFilters({ ...filters, q: e.target.value })}
            />
          </div>
          <div className="col-md-2">
            <label className="form-label small mb-1">Statut</label>
            <select className="form-select" value={filters.statut} onChange={(e) => setFilters({ ...filters, statut: e.target.value })}>
              <option value="">Tous</option>
              {Object.entries(STATUT_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </div>
          <div className="col-md-2">
            <label className="form-label small mb-1">Priorité</label>
            <select className="form-select" value={filters.priorite} onChange={(e) => setFilters({ ...filters, priorite: e.target.value })}>
              <option value="">Toutes</option>
              {Object.entries(PRIORITE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </div>
          <div className="col-md-3">
            <label className="form-label small mb-1">Catégorie</label>
            <select className="form-select" value={filters.categorie} onChange={(e) => setFilters({ ...filters, categorie: e.target.value })}>
              <option value="">Toutes</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.nom}</option>)}
            </select>
          </div>
          <div className="col-md-2">
            <button type="submit" className="btn btn-primary w-100"><i className="bi bi-funnel me-1"></i>Filtrer</button>
          </div>
        </div>
      </form>

      <div className="card">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th>#</th>
                <th>Titre</th>
                {isStaff && <th>Citoyen</th>}
                <th>Catégorie</th>
                <th>Priorité</th>
                <th>Statut</th>
                <th>Soumise le</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr><td colSpan={8} className="text-center py-4"><div className="spinner-border spinner-border-sm text-primary"></div></td></tr>
              )}
              {!loading && plaintes.length === 0 && (
                <tr><td colSpan={8} className="text-center text-muted py-4">Aucune plainte trouvée.</td></tr>
              )}
              {!loading && plaintes.map((p) => (
                <tr key={p.id}>
                  <td className="text-muted small">#{p.id}</td>
                  <td className="fw-semibold">{truncate(p.titre, 40)}</td>
                  {isStaff && <td>{p.citoyen.fullName}</td>}
                  <td>{p.categorie ? p.categorie.nom : <span className="text-muted">—</span>}</td>
                  <td><PrioriteBadge value={p.priorite} /></td>
                  <td><StatutBadge value={p.statut} /></td>
                  <td className="small text-muted">{formatDate(p.dateSoumission)}</td>
                  <td><Link to={`/plaintes/${p.id}`} className="btn btn-sm btn-outline-primary">Voir</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  )
}
