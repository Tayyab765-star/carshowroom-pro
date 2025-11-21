import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Inventory from './pages/Inventory'
import VehicleDetail from './pages/VehicleDetail'
import Customers from './pages/Customers'
import Appointments from './pages/Appointments'
import Sales from './pages/Sales'
import SignIn from './pages/SignIn'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import ProtectedRoute from './components/ProtectedRoute'
import ThemeToggle from './components/ThemeToggle'

export default function App(){
  return (
    <div className="app-root d-flex">
      <Sidebar />
      <div className="main flex-grow-1">
        <Navbar />
        <div className="container-fluid p-4">
          <div className="d-flex justify-content-end mb-3">
            <ThemeToggle />
          </div>
          <Routes>
            <Route path="/signin" element={<SignIn />} />
            <Route path="/" element={<Navigate to='/dashboard' replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/inventory" element={
              <ProtectedRoute><Inventory /></ProtectedRoute>
            } />
            <Route path="/vehicle/:id" element={<VehicleDetail />} />
            <Route path="/customers" element={<ProtectedRoute><Customers /></ProtectedRoute>} />
            <Route path="/appointments" element={<ProtectedRoute><Appointments /></ProtectedRoute>} />
            <Route path="/sales" element={<ProtectedRoute><Sales /></ProtectedRoute>} />
            <Route path="*" element={<h3>Page not found</h3>} />
          </Routes>
        </div>
      </div>
    </div>
  )
}
