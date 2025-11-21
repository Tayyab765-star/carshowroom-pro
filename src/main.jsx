import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { AuthProvider } from './contexts/AuthContext'
import { InventoryProvider } from './contexts/InventoryContext'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <InventoryProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </InventoryProvider>
    </AuthProvider>
  </React.StrictMode>
)
