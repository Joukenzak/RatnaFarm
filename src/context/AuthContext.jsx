import { createContext, useContext } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import { loginPelanggan, registrasiPelanggan, loginAdmin } from '../services/authService'

// Dua sesi terpisah: pelanggan (opsional) dan admin.
// Sesi disimpan di localStorage sementara; nanti diganti token dari backend.
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [pelanggan, setPelanggan] = useLocalStorage('ratna-farm-sesi-pelanggan', null)
  const [admin, setAdmin] = useLocalStorage('ratna-farm-sesi-admin', null)

  async function masukPelanggan(email, password) {
    const hasil = await loginPelanggan(email, password)
    if (hasil.ok) setPelanggan(hasil.pengguna)
    return hasil
  }

  // Setelah daftar langsung masuk
  async function daftarPelanggan(data) {
    const hasil = await registrasiPelanggan(data)
    if (hasil.ok) setPelanggan(hasil.pengguna)
    return hasil
  }

  function keluarPelanggan() {
    setPelanggan(null)
  }

  async function masukAdmin(username, password) {
    const hasil = await loginAdmin(username, password)
    if (hasil.ok) setAdmin(hasil.admin)
    return hasil
  }

  function keluarAdmin() {
    setAdmin(null)
  }

  return (
    <AuthContext.Provider
      value={{ pelanggan, admin, masukPelanggan, daftarPelanggan, keluarPelanggan, masukAdmin, keluarAdmin }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
