import React, { useEffect, useState } from 'react'
import Layout from '../components/Layout.jsx'
import Topbar from '../components/Topbar.jsx'
import api from '../api/axios.js'
import { useAuth } from '../context/AuthContext.jsx'
import { ROLE_LABELS } from '../utils.js'

export default function Profil() {
  const { refreshUser } = useAuth()
  const [form, setForm] = useState(null)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    api.get('/profile').then((res) => setForm({
      firstName: res.data.firstName || '',
      lastName: res.data.lastName || '',
      email: res.data.email || '',
      telephone: res.data.telephone || '',
      adresse: res.data.adresse || '',
      username: res.data.username,
      role: res.data.role,
    }))
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setMessage('')
    setSaving(true)
    try {
      await api.put('/profile', form)
      await refreshUser()
      setMessage('Profil mis à jour.')
    } catch (err) {
      setError(err.response?.data?.message || "Impossible de mettre à jour le profil.")
    } finally {
      setSaving(false)
    }
  }

  if (!form) {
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
      <Topbar title="Mon profil" />

      <div className="card p-4" style={{ maxWidth: '560px' }}>
        <p className="text-muted small mb-3">
          @{form.username} — <strong>{ROLE_LABELS[form.role] || form.role}</strong>
        </p>
        {message && <div className="alert alert-success py-2">{message}</div>}
        {error && <div className="alert alert-danger py-2">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="row g-2">
            <div className="col-6 mb-3">
              <label className="form-label">Prénom</label>
              <input className="form-control" value={form.firstName}
                onChange={(e) => setForm({ ...form, firstName: e.target.value })} />
            </div>
            <div className="col-6 mb-3">
              <label className="form-label">Nom</label>
              <input className="form-control" value={form.lastName}
                onChange={(e) => setForm({ ...form, lastName: e.target.value })} />
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div className="mb-3">
            <label className="form-label">Téléphone</label>
            <input className="form-control" value={form.telephone}
              onChange={(e) => setForm({ ...form, telephone: e.target.value })} />
          </div>
          <div className="mb-3">
            <label className="form-label">Adresse</label>
            <textarea className="form-control" rows={2} value={form.adresse}
              onChange={(e) => setForm({ ...form, adresse: e.target.value })} />
          </div>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Enregistrement...' : 'Enregistrer'}
          </button>
        </form>
      </div>
    </Layout>
  )
}
