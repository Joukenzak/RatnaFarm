import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { KeranjangProvider } from './context/KeranjangContext'
import { PesananProvider } from './context/PesananContext'
import { AuthProvider } from './context/AuthContext'
import { AdminProvider } from './context/AdminContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <KeranjangProvider>
        <PesananProvider>
          <AuthProvider>
            <AdminProvider>
              <App />
            </AdminProvider>
          </AuthProvider>
        </PesananProvider>
      </KeranjangProvider>
    </BrowserRouter>
  </StrictMode>,
)