import React, { useState } from 'react'
import { useInventory } from '../contexts/InventoryContext'

export default function Sales(){
  const {sales, vehicles} = useInventory()
  return (
    <div>
      <h2>Sales</h2>
      <div>
        {sales.map(s=> <div key={s.id} className="card p-2 mb-2">{s.date}: {s.buyerName} bought {s.vehicleMake} {s.vehicleModel} - ${s.amount}</div>)}
        {sales.length===0 && <div className="text-muted">No sales yet</div>}
      </div>
    </div>
  )
}
