import React from 'react'
export default function SearchInput({value, onChange, placeholder}) {
  return (
    <input className="form-control" value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder || 'Search...'} />
  )
}
