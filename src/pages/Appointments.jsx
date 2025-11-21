import React from 'react'
import { useInventory } from '../contexts/InventoryContext'

export default function Appointments(){
  const {appointments, updateAppointment, removeAppointment, vehicles, customers} = useInventory()
  function confirm(id){ updateAppointment(id, {status:'confirmed'}) }
  function reject(id){ updateAppointment(id, {status:'rejected'}) }
  return (
    <div>
      <h2>Appointments</h2>
      {appointments.map(a=>{
        const v = vehicles.find(x=>x.id===a.vehicleId)
        const c = customers.find(x=>x.id===a.customerId)
        return <div key={a.id} className="card p-2 mb-2">
          <div><strong>{c?.name || 'Customer'}</strong> requested test drive for <strong>{v?.make} {v?.model}</strong></div>
          <div className="small">Status: {a.status}</div>
          <div className="mt-2">
            <button className="btn btn-sm btn-success me-2" onClick={()=>confirm(a.id)}>Confirm</button>
            <button className="btn btn-sm btn-danger me-2" onClick={()=>reject(a.id)}>Reject</button>
            <button className="btn btn-sm btn-outline-secondary" onClick={()=>removeAppointment(a.id)}>Cancel</button>
          </div>
        </div>
      })}
      {appointments.length===0 && <div className="text-muted">No appointments</div>}
    </div>
  )
}
