import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from './context/AuthContext.jsx'

import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Dashboard from './pages/Dashboard.jsx'
import PlaintesList from './pages/PlaintesList.jsx'
import PlainteDetail from './pages/PlainteDetail.jsx'
import SoumettrePlainte from './pages/SoumettrePlainte.jsx'
import Categories from './pages/Categories.jsx'
import Utilisateurs from './pages/Utilisateurs.jsx'
import Notifications from './pages/Notifications.jsx'
import Profil from './pages/Profil.jsx'
import Historique from './pages/Historique.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'

export default function App() {
  const { loading } = useAuth()

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary"></div>
      </div>
    )
  }

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/inscription" element={<Register />} />

      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/plaintes" element={<ProtectedRoute><PlaintesList /></ProtectedRoute>} />
      <Route path="/plaintes/soumettre" element={<ProtectedRoute><SoumettrePlainte /></ProtectedRoute>} />
      <Route path="/plaintes/:id" element={<ProtectedRoute><PlainteDetail /></ProtectedRoute>} />
      <Route path="/historique" element={<ProtectedRoute><Historique /></ProtectedRoute>} />
      <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
      <Route path="/profil" element={<ProtectedRoute><Profil /></ProtectedRoute>} />

      <Route path="/categories" element={<ProtectedRoute adminOnly><Categories /></ProtectedRoute>} />
      <Route path="/utilisateurs" element={<ProtectedRoute adminOnly><Utilisateurs /></ProtectedRoute>} />

      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}
