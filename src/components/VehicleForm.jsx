import React, { useState, useEffect } from 'react'

export default function VehicleForm({initial, onSave, onCancel}){
  const [form, setForm] = useState(initial || {make:'', model:'', year:2023, price:0, status:'available', mileage:0, features:[]})
  useEffect(()=> setForm(initial || {make:'', model:'', year:2023, price:0, status:'available', mileage:0, features:[]}), [initial])
  function change(e){
    const {name, value} = e.target
    setForm(prev=>({...prev, [name]: name==='price' || name==='year' || name==='mileage' ? Number(value) : value}))
  }
  function submit(e){
    e.preventDefault()
    if(!form.make || !form.model){ alert('Make and model required'); return }
    onSave({...form, id: form.id || 'v'+Date.now()})
  }
  return (
    <form onSubmit={submit}>
      <div className="mb-2">
        <label className="form-label">Make</label>
        <input className="form-control" name="make" value={form.make} onChange={change} />
      </div>
      <div className="mb-2">
        <label className="form-label">Model</label>
        <input className="form-control" name="model" value={form.model} onChange={change} />
      </div>
      <div className="row">
        <div className="col">
          <label className="form-label">Year</label>
          <input type="number" className="form-control" name="year" value={form.year} onChange={change} />
        </div>
        <div className="col">
          <label className="form-label">Price</label>
          <input type="number" className="form-control" name="price" value={form.price} onChange={change} />
        </div>
      </div>
      <div className="mb-2">
        <label className="form-label">Status</label>
        <select className="form-select" name="status" value={form.status} onChange={change}>
          <option value="available">available</option>
          <option value="reserved">reserved</option>
          <option value="sold">sold</option>
        </select>
      </div>
      <div className="d-flex gap-2">
        <button className="btn btn-primary" type="submit">Save</button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  )
}
