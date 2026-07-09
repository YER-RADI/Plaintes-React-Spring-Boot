import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Register() {
  const [form, setForm] = useState({
    username: '', firstName: '', lastName: '', email: '', password: '', password2: '',
  })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (form.password !== form.password2) {
      setError('Les deux mots de passe ne correspondent pas.')
      return
    }
    setSubmitting(true)
    try {
      await register({
        username: form.username,
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        password: form.password,
      })
      navigate('/dashboard')
    } catch (err) {
      const data = err.response?.data
      if (data && typeof data === 'object') {
        const firstMsg = data.message || Object.values(data)[0]
        setError(firstMsg || "Impossible de créer le compte.")
      } else {
        setError("Impossible de créer le compte.")
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="auth-wrapper py-4">
      <div className="card auth-card p-4" style={{ maxWidth: '480px' }}>
        <div className="text-center mb-4">
          <i className="bi bi-person-plus-fill text-primary" style={{ fontSize: '2.5rem' }}></i>
          <h3 className="fw-bold mt-2">Créer un compte</h3>
          <p className="text-muted mb-0">Rejoignez la plateforme en tant que citoyen</p>
        </div>

        {error && <div className="alert alert-danger py-2">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="row g-2">
            <div className="col-6 mb-3">
              <label className="form-label">Prénom</label>
              <input className="form-control" value={form.firstName} onChange={update('firstName')} required />
            </div>
            <div className="col-6 mb-3">
              <label className="form-label">Nom</label>
              <input className="form-control" value={form.lastName} onChange={update('lastName')} required />
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label">Nom d'utilisateur</label>
            <input className="form-control" value={form.username} onChange={update('username')} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" value={form.email} onChange={update('email')} required />
          </div>
          <div className="row g-2">
            <div className="col-6 mb-3">
              <label className="form-label">Mot de passe</label>
              <input type="password" className="form-control" value={form.password} onChange={update('password')} required minLength={6} />
            </div>
            <div className="col-6 mb-3">
              <label className="form-label">Confirmer</label>
              <input type="password" className="form-control" value={form.password2} onChange={update('password2')} required minLength={6} />
            </div>
          </div>
          <button type="submit" className="btn btn-primary w-100" disabled={submitting}>
            {submitting ? 'Création...' : 'Créer mon compte'}
          </button>
        </form>

        <p className="text-center mt-3 mb-0 small">
          Déjà un compte ? <Link to="/login">Connectez-vous</Link>
        </p>
      </div>
    </div>
  )
}
