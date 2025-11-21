import React, { useState } from 'react'
import { useInventory } from '../contexts/InventoryContext'
import VehicleCard from '../components/VehicleCard'
import VehicleForm from '../components/VehicleForm'
import FilterBar from '../components/FilterBar'
import SearchInput from '../components/SearchInput'
import useDebouncedSearch from '../hooks/useDebouncedSearch'

export default function Inventory(){
  const {vehicles, addVehicle, updateVehicle, removeVehicle} = useInventory()
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [filters, setFilters] = useState({})
  const [q, setQ] = useState('')
  const dq = useDebouncedSearch(q, 250)

  function onSave(v){
    if(vehicles.find(x=>x.id===v.id)) updateVehicle(v.id, v)
    else addVehicle(v)
    setShowForm(false); setEditing(null)
  }

  let list = vehicles.filter(v=>{
    if(filters.make && !v.make.toLowerCase().includes(filters.make.toLowerCase())) return false
    if(filters.model && !v.model.toLowerCase().includes(filters.model.toLowerCase())) return false
    if(filters.status && v.status !== filters.status) return false
    if(filters.minPrice && v.price < Number(filters.minPrice)) return false
    if(filters.maxPrice && v.price > Number(filters.maxPrice)) return false
    if(dq && !(v.make + ' ' + v.model + ' ' + v.year).toLowerCase().includes(dq.toLowerCase())) return false
    return true
  })

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Inventory</h2>
        <div className="d-flex gap-2">
          <SearchInput value={q} onChange={setQ} placeholder="Search vehicles..." />
          <button className="btn btn-success" onClick={()=>{ setShowForm(true); setEditing(null) }}>Add Vehicle</button>
        </div>
      </div>
      <FilterBar filters={filters} setFilters={setFilters} />
      {showForm && <div className="card p-3 mb-3"><VehicleForm initial={editing} onSave={onSave} onCancel={()=>{setShowForm(false); setEditing(null)}}/></div>}
      <div>
        {list.map(v=> <VehicleCard key={v.id} v={v} onEdit={(x)=>{ setEditing(x); setShowForm(true)}} onDelete={removeVehicle} />)}
        {list.length===0 && <div className="alert alert-info">No vehicles found</div>}
      </div>
    </div>
  )
}
