import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await login(username, password)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || "Nom d'utilisateur ou mot de passe incorrect.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="auth-wrapper">
      <div className="card auth-card p-4">
        <div className="text-center mb-4">
          <i className="bi bi-megaphone-fill text-primary" style={{ fontSize: '2.5rem' }}></i>
          <h3 className="fw-bold mt-2">Gestion des Plaintes</h3>
          <p className="text-muted mb-0">Connectez-vous à votre compte</p>
        </div>

        {error && <div className="alert alert-danger py-2">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Nom d'utilisateur</label>
            <input
              type="text"
              className="form-control"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              autoFocus
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Mot de passe</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-100" disabled={submitting}>
            {submitting ? 'Connexion...' : 'Se connecter'}
          </button>
        </form>

        <p className="text-center mt-3 mb-0 small">
          Pas encore de compte ? <Link to="/inscription">Inscrivez-vous</Link>
        </p>
        <p className="text-center mt-2 mb-0 small text-muted">
          Compte admin par défaut : <code>admin</code> / <code>admin1234</code>
        </p>
      </div>
    </div>
  )
}
