import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useInventory } from '../contexts/InventoryContext'

export default function VehicleDetail(){
  const {id} = useParams()
  const nav = useNavigate()
  const {vehicles, addAppointment, customers, addCustomer, markSold} = useInventory()
  const v = vehicles.find(x=>x.id===id)
  if(!v) return <div><h3>Vehicle not found</h3></div>

  function scheduleTestDrive(){
    const name = prompt('Your name for test drive?')
    if(!name) return
    let cust = customers.find(c=>c.name===name)
    if(!cust){ cust = {id:'c'+Date.now(), name, phone:''}; addCustomer(cust) }
    const ap = {id:'a'+Date.now(), vehicleId: v.id, customerId: cust.id, date: new Date().toISOString(), status:'requested'}
    addAppointment(ap)
    alert('Appointment requested')
  }

  function sell(){
    const buyer = prompt('Buyer name?')
    if(!buyer) return
    const amt = Number(prompt('Amount?') || v.price)
    const sale = {id:'s'+Date.now(), vehicleId: v.id, vehicleMake: v.make, vehicleModel: v.model, buyerName: buyer, amount: amt, date: new Date().toISOString()}
    markSold(v.id, sale)
    nav('/sales')
  }

  return (
    <div>
      <h3>{v.make} {v.model} <small className="text-muted">({v.year})</small></h3>
      <div className="row">
        <div className="col-md-8">
          <div className="card p-3 mb-3">
            <div><strong>Price:</strong> ${v.price}</div>
            <div><strong>Mileage:</strong> {v.mileage}</div>
            <div><strong>Features:</strong> {(v.features||[]).join(', ')}</div>
            <div className="mt-3">
              <button className="btn btn-primary me-2" onClick={scheduleTestDrive}>Request Test Drive</button>
              <button className="btn btn-success" onClick={sell}>Mark as Sold</button>
            </div>
          </div>
          <div className="card p-3">
            <h5>Financing Estimator</h5>
            <p>Monthly payment (simple estimator):</p>
            <Estimator price={v.price} />
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-3">
            <h6>Activity</h6>
            {(v.activity||[]).slice().reverse().map((a,i)=> <div key={i} className="small">{new Date(a.ts).toLocaleString()}: {a.note}</div>)}
            {(v.activity||[]).length===0 && <div className="small text-muted">No activity</div>}
          </div>
        </div>
      </div>
    </div>
  )
}

function Estimator({price}){
  const months = 36
  const rate = 0.07
  const monthly = ((price*(1+rate))/months).toFixed(2)
  return <div>${monthly} / month (approx for 36 months)</div>
}
