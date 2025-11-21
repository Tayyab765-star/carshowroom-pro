import React, { useState } from 'react'
import { useInventory } from '../contexts/InventoryContext'

export default function Customers(){
  const {customers, addCustomer, updateCustomer} = useInventory()
  const [name, setName] = useState('')

  function add(){
    if(!name) return alert('Enter name')
    addCustomer({id:'c'+Date.now(), name, phone:''})
    setName('')
  }
  return (
    <div>
      <h2>Customers</h2>
      <div className="card p-3 mb-3">
        <div className="input-group">
          <input className="form-control" value={name} onChange={e=>setName(e.target.value)} placeholder="Customer name" />
          <button className="btn btn-primary" onClick={add}>Add</button>
        </div>
      </div>
      <div>
        {customers.map(c=> <div key={c.id} className="card p-2 mb-2">{c.name}</div>)}
        {customers.length===0 && <div className="text-muted">No customers yet</div>}
      </div>
    </div>
  )
}
