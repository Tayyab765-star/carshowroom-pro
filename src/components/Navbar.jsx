import React from 'react'
import { useAuth } from '../contexts/AuthContext'
import { Link, useNavigate } from 'react-router-dom'
export default function Navbar(){
  const {user, signOut} = useAuth()
  const nav = useNavigate()
  function logout(){ signOut(); nav('/signin') }
  return (
    <nav className="navbar navbar-expand bg-light px-3">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/dashboard">CarShowroom Pro</Link>
        <div className="d-flex align-items-center">
          {user ? <>
            <span className="me-2">Hi, {user.name}</span>
            <button className="btn btn-sm btn-outline-secondary" onClick={logout}>Sign out</button>
          </> : <Link to="/signin" className="btn btn-sm btn-primary">Sign in</Link>}
        </div>
      </div>
    </nav>
  )
}
