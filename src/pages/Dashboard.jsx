import React from 'react'
import { useInventory } from '../contexts/InventoryContext'

export default function Dashboard(){
  const {vehicles, appointments, sales} = useInventory()
  const available = vehicles.filter(v=>v.status==='available').length
  return (
    <div>
      <h2>Dashboard</h2>
      <div className="row">
        <div className="col-md-4"><div className="card p-3">Total vehicles: {vehicles.length}</div></div>
        <div className="col-md-4"><div className="card p-3">Available: {available}</div></div>
        <div className="col-md-4"><div className="card p-3">Appointments: {appointments.length}</div></div>
      </div>
      <div className="mt-4">
        <h5>Recent Sales</h5>
        {sales.slice(0,5).map(s=> <div key={s.id} className="card p-2 mb-2">{s.buyerName} bought {s.vehicleMake} {s.vehicleModel} - ${s.amount}</div>)}
      </div>
    </div>
  )
}
