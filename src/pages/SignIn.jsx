import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function SignIn(){
  const {signIn} = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const nav = useNavigate()
  function submit(e){
    e.preventDefault()
    signIn({email, password})
    nav('/dashboard')
  }
  return (
    <div className="d-flex justify-content-center">
      <form onSubmit={submit} className="card p-4" style={{minWidth:320}}>
        <h4>Sign In</h4>
        <div className="mb-2">
          <label className="form-label">Email</label>
          <input className="form-control" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div className="mb-2">
          <label className="form-label">Password</label>
          <input type="password" className="form-control" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        <button className="btn btn-primary" type="submit">Sign In</button>
      </form>
    </div>
  )
}
