import React from 'react'
export default function FilterBar({filters, setFilters}){
  function change(e){
    const {name, value} = e.target
    setFilters(prev=>({...prev, [name]: value}))
  }
  return (
    <div className="card mb-3 p-3">
      <div className="row g-2">
        <div className="col-md-3"><input className="form-control" name="make" value={filters.make||''} onChange={change} placeholder="Make" /></div>
        <div className="col-md-3"><input className="form-control" name="model" value={filters.model||''} onChange={change} placeholder="Model" /></div>
        <div className="col-md-2"><input className="form-control" name="minPrice" value={filters.minPrice||''} onChange={change} placeholder="Min Price" /></div>
        <div className="col-md-2"><input className="form-control" name="maxPrice" value={filters.maxPrice||''} onChange={change} placeholder="Max Price" /></div>
        <div className="col-md-2"><select className="form-select" name="status" value={filters.status||''} onChange={change}><option value="">Any</option><option>available</option><option>reserved</option><option>sold</option></select></div>
      </div>
    </div>
  )
}
