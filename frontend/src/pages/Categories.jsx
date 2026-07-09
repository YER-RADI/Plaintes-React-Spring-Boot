import React, { useEffect, useState } from 'react'
import Layout from '../components/Layout.jsx'
import Topbar from '../components/Topbar.jsx'
import api from '../api/axios.js'
import { CATEGORIE_TYPE_LABELS } from '../utils.js'

const emptyForm = { nom: '', type: 'autre', description: '' }

export default function Categories() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const load = () => {
    setLoading(true)
    api.get('/categories/admin').then((res) => setCategories(res.data)).finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const startEdit = (cat) => {
    setEditingId(cat.id)
    setForm({ nom: cat.nom, type: cat.type, description: cat.description || '' })
  }

  const cancelEdit = () => {
    setEditingId(null)
    setForm(emptyForm)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSaving(true)
    try {
      if (editingId) {
        await api.put(`/categories/${editingId}`, form)
      } else {
        await api.post('/categories', form)
      }
      cancelEdit()
      load()
    } catch (err) {
      setError(err.response?.data?.message || "Impossible d'enregistrer la catégorie.")
    } finally {
      setSaving(false)
    }
  }

  return (
    <Layout>
      <Topbar title="Catégories" />

      <div className="row g-4">
        <div className="col-lg-5">
          <div className="card">
            <div className="card-header fw-semibold">
              {editingId ? 'Modifier la catégorie' : 'Nouvelle catégorie'}
            </div>
            <div className="card-body">
              {error && <div className="alert alert-danger py-2">{error}</div>}
              <form onSubmit={handleSubmit}>
                <div className="mb-2">
                  <label className="form-label small">Nom</label>
                  <input className="form-control" value={form.nom}
                    onChange={(e) => setForm({ ...form, nom: e.target.value })} required />
                </div>
                <div className="mb-2">
                  <label className="form-label small">Type</label>
                  <select className="form-select" value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}>
                    {Object.entries(CATEGORIE_TYPE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label small">Description</label>
                  <textarea className="form-control" rows={3} value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })} />
                </div>
                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-primary flex-fill" disabled={saving}>
                    {saving ? 'Enregistrement...' : editingId ? 'Enregistrer' : 'Créer'}
                  </button>
                  {editingId && (
                    <button type="button" className="btn btn-outline-secondary" onClick={cancelEdit}>Annuler</button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="col-lg-7">
          <div className="card">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr><th>Nom</th><th>Type</th><th>Plaintes</th><th></th></tr>
                </thead>
                <tbody>
                  {loading && (
                    <tr><td colSpan={4} className="text-center py-4"><div className="spinner-border spinner-border-sm text-primary"></div></td></tr>
                  )}
                  {!loading && categories.length === 0 && (
                    <tr><td colSpan={4} className="text-center text-muted py-4">Aucune catégorie.</td></tr>
                  )}
                  {!loading && categories.map((c) => (
                    <tr key={c.id}>
                      <td className="fw-semibold">{c.nom}</td>
                      <td>{CATEGORIE_TYPE_LABELS[c.type] || c.type}</td>
                      <td><span className="badge bg-primary rounded-pill">{c.nbPlaintes}</span></td>
                      <td>
                        <button className="btn btn-sm btn-outline-primary" onClick={() => startEdit(c)}>
                          <i className="bi bi-pencil"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
