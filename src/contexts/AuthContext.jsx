import React, { createContext, useContext, useState, useEffect } from 'react'
const AuthContext = createContext()
export function useAuth(){ return useContext(AuthContext) }

export function AuthProvider({children}){
  const [user, setUser] = useState(null)

  useEffect(()=>{
    const saved = localStorage.getItem('cs_user')
    if(saved) setUser(JSON.parse(saved))
  },[])

  function signIn({email, password}){
    // fake auth: accept any email/password
    const u = {id: Date.now(), name: email.split('@')[0], email}
    setUser(u)
    localStorage.setItem('cs_user', JSON.stringify(u))
    return true
  }
  function signOut(){
    setUser(null)
    localStorage.removeItem('cs_user')
  }

  return <AuthContext.Provider value={{user, signIn, signOut}}>{children}</AuthContext.Provider>
}
