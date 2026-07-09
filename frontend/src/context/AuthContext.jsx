import React, { createContext, useContext, useEffect, useState } from 'react'
import api from '../api/axios.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('plaintes_user')
    return stored ? JSON.parse(stored) : null
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('plaintes_token')
    if (!token) {
      setLoading(false)
      return
    }
    api.get('/auth/me')
      .then((res) => {
        setUser(res.data)
        localStorage.setItem('plaintes_user', JSON.stringify(res.data))
      })
      .catch(() => {
        localStorage.removeItem('plaintes_token')
        localStorage.removeItem('plaintes_user')
        setUser(null)
      })
      .finally(() => setLoading(false))
  }, [])

  const login = async (username, password) => {
    const res = await api.post('/auth/login', { username, password })
    localStorage.setItem('plaintes_token', res.data.token)
    localStorage.setItem('plaintes_user', JSON.stringify(res.data.user))
    setUser(res.data.user)
    return res.data.user
  }

  const register = async (payload) => {
    const res = await api.post('/auth/register', payload)
    localStorage.setItem('plaintes_token', res.data.token)
    localStorage.setItem('plaintes_user', JSON.stringify(res.data.user))
    setUser(res.data.user)
    return res.data.user
  }

  const logout = () => {
    localStorage.removeItem('plaintes_token')
    localStorage.removeItem('plaintes_user')
    setUser(null)
  }

  const refreshUser = async () => {
    const res = await api.get('/auth/me')
    setUser(res.data)
    localStorage.setItem('plaintes_user', JSON.stringify(res.data))
    return res.data
  }

  const isStaff = user && ['employe', 'responsable', 'administrateur'].includes(user.role)
  const isAdmin = user && user.role === 'administrateur'

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refreshUser, isStaff, isAdmin }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
