import React, { useEffect, useState } from 'react'
import Layout from '../components/Layout.jsx'
import Topbar from '../components/Topbar.jsx'
import api from '../api/axios.js'
import { ROLE_LABELS } from '../utils.js'

export default function Utilisateurs() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [savingId, setSavingId] = useState(null)

  const load = () => {
    setLoading(true)
    api.get('/users').then((res) => setUsers(res.data)).finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const handleRoleChange = async (userId, role) => {
    setSavingId(userId)
    try {
      await api.put(`/users/${userId}/role`, { role })
      load()
    } finally {
      setSavingId(null)
    }
  }

  return (
    <Layout>
      <Topbar title="Utilisateurs" />

      <div className="card">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              <tr><th>Utilisateur</th><th>Email</th><th>Rôle</th></tr>
            </thead>
            <tbody>
              {loading && (
                <tr><td colSpan={3} className="text-center py-4"><div className="spinner-border spinner-border-sm text-primary"></div></td></tr>
              )}
              {!loading && users.map((u) => (
                <tr key={u.id}>
                  <td className="fw-semibold">{u.fullName} <span className="text-muted small">@{u.username}</span></td>
                  <td>{u.email}</td>
                  <td style={{ maxWidth: '220px' }}>
                    <select
                      className="form-select form-select-sm"
                      value={u.role}
                      disabled={savingId === u.id}
                      onChange={(e) => handleRoleChange(u.id, e.target.value)}
                    >
                      {Object.entries(ROLE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  )
}
