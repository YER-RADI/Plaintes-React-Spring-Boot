import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Layout from '../components/Layout.jsx'
import Topbar from '../components/Topbar.jsx'
import api from '../api/axios.js'
import { StatutBadge, PrioriteBadge } from '../components/Badges.jsx'
import { STATUT_LABELS, PRIORITE_LABELS, formatDate } from '../utils.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function PlainteDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, isStaff, isAdmin } = useAuth()

  const [plainte, setPlainte] = useState(null)
  const [categories, setCategories] = useState([])
  const [assignable, setAssignable] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [actionText, setActionText] = useState('')
  const [savingAction, setSavingAction] = useState(false)

  const [editForm, setEditForm] = useState(null)
  const [savingEdit, setSavingEdit] = useState(false)

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const load = () => {
    setLoading(true)
    api.get(`/plaintes/${id}`)
      .then((res) => {
        setPlainte(res.data)
        setEditForm({
          titre: res.data.titre,
          categorieId: res.data.categorie?.id || '',
          description: res.data.description,
          localisation: res.data.localisation || '',
          statut: res.data.statut,
          priorite: res.data.priorite,
          responsableId: res.data.responsable?.id || '',
        })
      })
      .catch(() => setError("Impossible de charger cette plainte."))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
    if (isStaff) {
      api.get('/categories').then((res) => setCategories(res.data))
      api.get('/users/assignable').then((res) => setAssignable(res.data))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  const handleAddAction = async (e) => {
    e.preventDefault()
    if (!actionText.trim()) return
    setSavingAction(true)
    try {
      await api.post(`/plaintes/${id}/actions`, { description: actionText })
      setActionText('')
      load()
    } catch (err) {
      setError(err.response?.data?.message || "Impossible d'ajouter l'action.")
    } finally {
      setSavingAction(false)
    }
  }

  const handleUpdate = async (e) => {
    e.preventDefault()
    setSavingEdit(true)
    try {
      const payload = {
        ...editForm,
        categorieId: editForm.categorieId ? Number(editForm.categorieId) : null,
        responsableId: editForm.responsableId ? Number(editForm.responsableId) : null,
      }
      await api.put(`/plaintes/${id}`, payload)
      load()
    } catch (err) {
      setError(err.response?.data?.message || "Impossible de mettre à jour la plainte.")
    } finally {
      setSavingEdit(false)
    }
  }

  const handleDelete = async () => {
    try {
      await api.delete(`/plaintes/${id}`)
      navigate('/plaintes')
    } catch (err) {
      setError(err.response?.data?.message || "Impossible de supprimer la plainte.")
    }
  }

  if (loading) {
    return (
      <Layout>
        <div className="d-flex justify-content-center py-5">
          <div className="spinner-border text-primary"></div>
        </div>
      </Layout>
    )
  }

  if (!plainte) {
    return (
      <Layout>
        <div className="alert alert-danger">{error || "Plainte introuvable."}</div>
      </Layout>
    )
  }

  const canDelete = plainte.citoyen.id === user.id || isAdmin

  return (
    <Layout>
      <Topbar title={`Plainte #${plainte.id}`} />

      {error && <div className="alert alert-danger py-2">{error}</div>}

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="card mb-4">
            <div className="card-header d-flex justify-content-between align-items-center">
              <span className="fw-semibold">{plainte.titre}</span>
              <div className="d-flex gap-2">
                <StatutBadge value={plainte.statut} />
                <PrioriteBadge value={plainte.priorite} />
              </div>
            </div>
            <div className="card-body">
              <p style={{ whiteSpace: 'pre-wrap' }}>{plainte.description}</p>
              <dl className="row small mb-0">
                <dt className="col-sm-3 text-muted">Citoyen</dt>
                <dd className="col-sm-9">{plainte.citoyen.fullName}</dd>
                <dt className="col-sm-3 text-muted">Catégorie</dt>
                <dd className="col-sm-9">{plainte.categorie ? plainte.categorie.nom : '—'}</dd>
                <dt className="col-sm-3 text-muted">Localisation</dt>
                <dd className="col-sm-9">{plainte.localisation || '—'}</dd>
                <dt className="col-sm-3 text-muted">Responsable</dt>
                <dd className="col-sm-9">{plainte.responsable ? plainte.responsable.fullName : '—'}</dd>
                <dt className="col-sm-3 text-muted">Soumise le</dt>
                <dd className="col-sm-9">{formatDate(plainte.dateSoumission)}</dd>
                <dt className="col-sm-3 text-muted">Mise à jour le</dt>
                <dd className="col-sm-9">{formatDate(plainte.dateMiseAJour)}</dd>
              </dl>
            </div>
          </div>

          <div className="card">
            <div className="card-header fw-semibold">Historique des actions</div>
            <ul className="list-group list-group-flush">
              {plainte.actions.length === 0 && (
                <li className="list-group-item text-muted text-center">Aucune action pour le moment.</li>
              )}
              {plainte.actions.map((a) => (
                <li key={a.id} className="list-group-item">
                  <div className="d-flex justify-content-between">
                    <span className="fw-semibold small">{a.auteurFullName}</span>
                    <span className="text-muted small">{formatDate(a.date)}</span>
                  </div>
                  <div style={{ whiteSpace: 'pre-wrap' }}>{a.description}</div>
                </li>
              ))}
            </ul>
            {isStaff && (
              <div className="card-body">
                <form onSubmit={handleAddAction}>
                  <label className="form-label small">Description de l'action</label>
                  <textarea
                    className="form-control mb-2"
                    rows={3}
                    value={actionText}
                    onChange={(e) => setActionText(e.target.value)}
                    placeholder="Décrivez l'action entreprise..."
                  />
                  <button type="submit" className="btn btn-primary btn-sm" disabled={savingAction}>
                    {savingAction ? 'Ajout...' : 'Ajouter une action'}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>

        <div className="col-lg-4">
          {isStaff && editForm && (
            <div className="card mb-3">
              <div className="card-header fw-semibold">Modifier la plainte</div>
              <div className="card-body">
                <form onSubmit={handleUpdate}>
                  <div className="mb-2">
                    <label className="form-label small">Titre</label>
                    <input className="form-control" value={editForm.titre}
                      onChange={(e) => setEditForm({ ...editForm, titre: e.target.value })} />
                  </div>
                  <div className="mb-2">
                    <label className="form-label small">Catégorie</label>
                    <select className="form-select" value={editForm.categorieId}
                      onChange={(e) => setEditForm({ ...editForm, categorieId: e.target.value })}>
                      <option value="">—</option>
                      {categories.map((c) => <option key={c.id} value={c.id}>{c.nom}</option>)}
                    </select>
                  </div>
                  <div className="mb-2">
                    <label className="form-label small">Description</label>
                    <textarea className="form-control" rows={3} value={editForm.description}
                      onChange={(e) => setEditForm({ ...editForm, description: e.target.value })} />
                  </div>
                  <div className="mb-2">
                    <label className="form-label small">Localisation</label>
                    <input className="form-control" value={editForm.localisation}
                      onChange={(e) => setEditForm({ ...editForm, localisation: e.target.value })} />
                  </div>
                  <div className="mb-2">
                    <label className="form-label small">Statut</label>
                    <select className="form-select" value={editForm.statut}
                      onChange={(e) => setEditForm({ ...editForm, statut: e.target.value })}>
                      {Object.entries(STATUT_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                    </select>
                  </div>
                  <div className="mb-2">
                    <label className="form-label small">Priorité</label>
                    <select className="form-select" value={editForm.priorite}
                      onChange={(e) => setEditForm({ ...editForm, priorite: e.target.value })}>
                      {Object.entries(PRIORITE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label small">Responsable</label>
                    <select className="form-select" value={editForm.responsableId}
                      onChange={(e) => setEditForm({ ...editForm, responsableId: e.target.value })}>
                      <option value="">—</option>
                      {assignable.map((u) => <option key={u.id} value={u.id}>{u.fullName}</option>)}
                    </select>
                  </div>
                  <button type="submit" className="btn btn-primary w-100" disabled={savingEdit}>
                    {savingEdit ? 'Enregistrement...' : 'Enregistrer les modifications'}
                  </button>
                </form>
              </div>
            </div>
          )}

          {canDelete && (
            <div className="card border-danger">
              <div className="card-body">
                {!showDeleteConfirm ? (
                  <button className="btn btn-outline-danger w-100" onClick={() => setShowDeleteConfirm(true)}>
                    <i className="bi bi-trash me-1"></i>Supprimer la plainte
                  </button>
                ) : (
                  <>
                    <p className="small mb-2">Confirmer la suppression de cette plainte ? Cette action est irréversible.</p>
                    <div className="d-flex gap-2">
                      <button className="btn btn-danger flex-fill" onClick={handleDelete}>Confirmer</button>
                      <button className="btn btn-outline-secondary flex-fill" onClick={() => setShowDeleteConfirm(false)}>Annuler</button>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  )
}
