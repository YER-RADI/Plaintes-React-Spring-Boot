import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout.jsx'
import Topbar from '../components/Topbar.jsx'
import api from '../api/axios.js'

export default function SoumettrePlainte() {
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState({ titre: '', categorieId: '', description: '', localisation: '' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    api.get('/categories').then((res) => setCategories(res.data))
  }, [])

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const payload = {
        titre: form.titre,
        description: form.description,
        localisation: form.localisation,
        categorieId: form.categorieId ? Number(form.categorieId) : null,
      }
      const res = await api.post('/plaintes', payload)
      navigate(`/plaintes/${res.data.id}`)
    } catch (err) {
      setError(err.response?.data?.message || "Impossible de soumettre la plainte.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Layout>
      <Topbar title="Soumettre une plainte" />

      <div className="card p-4" style={{ maxWidth: '720px' }}>
        {error && <div className="alert alert-danger py-2">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Titre de la plainte</label>
            <input className="form-control" value={form.titre} onChange={update('titre')} required placeholder="Titre de la plainte" />
          </div>
          <div className="mb-3">
            <label className="form-label">Catégorie</label>
            <select className="form-select" value={form.categorieId} onChange={update('categorieId')}>
              <option value="">Sélectionnez une catégorie</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.nom}</option>)}
            </select>
          </div>
          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea
              className="form-control"
              rows={4}
              value={form.description}
              onChange={update('description')}
              required
              placeholder="Décrivez votre problème..."
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Localisation</label>
            <input
              className="form-control"
              value={form.localisation}
              onChange={update('localisation')}
              placeholder="Adresse ou lieu concerné"
            />
          </div>
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Envoi...' : 'Soumettre la plainte'}
          </button>
        </form>
      </div>
    </Layout>
  )
}
