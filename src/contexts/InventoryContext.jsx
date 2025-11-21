import React, { createContext, useContext } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
const InventoryContext = createContext()
export function useInventory(){ return useContext(InventoryContext) }

const sampleVehicles = [
  {id: 'v1', make: 'Toyota', model: 'Corolla', year: 2020, price: 22000, status: 'available', images: [], mileage: 15000, features: ['AC','ABS'], activity: []},
  {id: 'v2', make: 'Honda', model: 'Civic', year: 2019, price: 24000, status: 'reserved', images: [], mileage: 20000, features: ['Sunroof'], activity: []},
  {id: 'v3', make: 'Tesla', model: 'Model 3', year: 2022, price: 42000, status: 'available', images: [], mileage: 8000, features: ['Autopilot'], activity: []}
]

export function InventoryProvider({children}){
  const [vehicles, setVehicles] = useLocalStorage('cs_vehicles', sampleVehicles)
  const [customers, setCustomers] = useLocalStorage('cs_customers', [])
  const [appointments, setAppointments] = useLocalStorage('cs_appointments', [])
  const [sales, setSales] = useLocalStorage('cs_sales', [])

  function addVehicle(v){
    setVehicles(prev=>[v, ...prev])
  }
  function updateVehicle(id, patch){
    setVehicles(prev => prev.map(p => p.id===id ? {...p, ...patch, activity: [...(p.activity||[]), {ts: Date.now(), note: 'Vehicle updated'}]} : p))
  }
  function removeVehicle(id){
    setVehicles(prev => prev.filter(p => p.id!==id))
  }
  function markSold(id, saleRecord){
    updateVehicle(id, {status: 'sold'})
    setSales(prev=>[saleRecord, ...prev])
  }
  // customers
  function addCustomer(c){ setCustomers(prev=>[c,...prev]) }
  function updateCustomer(id, patch){ setCustomers(prev=>prev.map(p=>p.id===id?{...p,...patch}:p)) }
  // appointments
  function addAppointment(a){ setAppointments(prev=>[a,...prev]) }
  function updateAppointment(id, patch){ setAppointments(prev=>prev.map(p=>p.id===id?{...p,...patch}:p)) }
  function removeAppointment(id){ setAppointments(prev=>prev.filter(p=>p.id!==id)) }

  return (
    <InventoryContext.Provider value={{
      vehicles, addVehicle, updateVehicle, removeVehicle, markSold,
      customers, addCustomer, updateCustomer,
      appointments, addAppointment, updateAppointment, removeAppointment,
      sales
    }}>
      {children}
    </InventoryContext.Provider>
  )
}
