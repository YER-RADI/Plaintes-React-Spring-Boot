import React from 'react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Sidebar() {
  const { isStaff, isAdmin } = useAuth()

  return (
    <nav className="sidebar py-3">
      <div className="px-3 pb-3 mb-2 border-bottom border-secondary-subtle">
        <span className="fw-bold fs-5 text-white"><i className="bi bi-megaphone-fill me-2"></i>Plaintes</span>
      </div>
      <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'active' : ''}>
        <i className="bi bi-speedometer2 me-2"></i>Tableau de bord
      </NavLink>
      <NavLink to="/plaintes" className={({ isActive }) => isActive ? 'active' : ''}>
        <i className="bi bi-clipboard-data me-2"></i>Plaintes
      </NavLink>
      {!isStaff && (
        <NavLink to="/plaintes/soumettre" className={({ isActive }) => isActive ? 'active' : ''}>
          <i className="bi bi-plus-circle me-2"></i>Soumettre une plainte
        </NavLink>
      )}
      <NavLink to="/historique" className={({ isActive }) => isActive ? 'active' : ''}>
        <i className="bi bi-clock-history me-2"></i>Historique
      </NavLink>
      <NavLink to="/notifications" className={({ isActive }) => isActive ? 'active' : ''}>
        <i className="bi bi-bell me-2"></i>Notifications
      </NavLink>
      {isAdmin && (
        <>
          <NavLink to="/categories" className={({ isActive }) => isActive ? 'active' : ''}>
            <i className="bi bi-tags me-2"></i>Catégories
          </NavLink>
          <NavLink to="/utilisateurs" className={({ isActive }) => isActive ? 'active' : ''}>
            <i className="bi bi-people me-2"></i>Utilisateurs
          </NavLink>
        </>
      )}
      <NavLink to="/profil" className={({ isActive }) => isActive ? 'active' : ''}>
        <i className="bi bi-person-circle me-2"></i>Mon profil
      </NavLink>
    </nav>
  )
}
