import React, { useEffect, useState } from 'react'
export default function ThemeToggle(){
  const [theme, setTheme] = useState(localStorage.getItem('cs_theme') || 'light')
  useEffect(()=>{ document.documentElement.setAttribute('data-theme', theme); localStorage.setItem('cs_theme', theme) }, [theme])
  return (
    <div className="d-flex align-items-center">
      <button className="btn btn-sm btn-outline-dark" onClick={()=>setTheme(t=> t==='light'?'dark':'light')}>
        Toggle {theme==='light'?'Dark':'Light'}
      </button>
    </div>
  )
}
