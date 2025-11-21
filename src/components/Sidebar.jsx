import React from 'react'
import { NavLink } from 'react-router-dom'
export default function Sidebar(){
  return (
    <div className="sidebar bg-dark text-white vh-100 p-3">
      <h5 className="text-white">Menu</h5>
      <ul className="nav flex-column">
        <li className="nav-item"><NavLink to="/dashboard" className="nav-link text-white">Dashboard</NavLink></li>
        <li className="nav-item"><NavLink to="/inventory" className="nav-link text-white">Inventory</NavLink></li>
        <li className="nav-item"><NavLink to="/customers" className="nav-link text-white">Customers</NavLink></li>
        <li className="nav-item"><NavLink to="/appointments" className="nav-link text-white">Appointments</NavLink></li>
        <li className="nav-item"><NavLink to="/sales" className="nav-link text-white">Sales</NavLink></li>
      </ul>
    </div>
  )
}
