import React from 'react'
import Sidebar from './Sidebar.jsx'

export default function Layout({ title, children }) {
  return (
    <div className="d-flex app-shell">
      <Sidebar />
      <div className="main-content w-100">
        {children}
      </div>
    </div>
  )
}
