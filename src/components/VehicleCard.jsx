import React from 'react'
import { Link } from 'react-router-dom'
export default function VehicleCard({v, onEdit, onDelete}){
  return (
    <div className="card mb-3">
      <div className="card-body d-flex justify-content-between align-items-center">
        <div>
          <h5>{v.make} {v.model} <small className="text-muted">({v.year})</small></h5>
          <div>Price: ${v.price}</div>
          <div>Status: <strong>{v.status}</strong></div>
        </div>
        <div className="text-end">
          <Link to={"/vehicle/"+v.id} className="btn btn-sm btn-outline-primary me-2">View</Link>
          <button className="btn btn-sm btn-outline-secondary me-2" onClick={()=>onEdit(v)}>Edit</button>
          <button className="btn btn-sm btn-danger" onClick={()=>onDelete(v.id)}>Delete</button>
        </div>
      </div>
    </div>
  )
}
