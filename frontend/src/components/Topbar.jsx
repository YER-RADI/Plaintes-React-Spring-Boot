import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { ROLE_LABELS } from '../utils.js'

export default function Topbar({ title }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="d-flex justify-content-between align-items-center mb-4">
      <h3 className="mb-0 fw-bold">{title}</h3>
      <div className="d-flex align-items-center gap-3">
        <div className="text-end">
          <div className="fw-semibold">{user?.fullName}</div>
          <div className="small text-muted">{ROLE_LABELS[user?.role] || user?.role}</div>
        </div>
        <button className="btn btn-outline-secondary btn-sm" onClick={handleLogout}>
          <i className="bi bi-box-arrow-right me-1"></i>Déconnexion
        </button>
      </div>
    </div>
  )
}
