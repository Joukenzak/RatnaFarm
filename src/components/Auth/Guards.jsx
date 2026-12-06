import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

// Halaman khusus pelanggan yang sudah login (contoh: /riwayat).
// Belum login -> diarahkan ke /masuk, lalu kembali ke halaman asal setelah login.
export function WajibPelanggan() {
  const { pelanggan } = useAuth()
  const lokasi = useLocation()
  if (!pelanggan) return <Navigate to="/masuk" replace state={{ dari: lokasi.pathname }} />
  return <Outlet />
}

// Semua halaman /admin/* kecuali /admin/login
export function WajibAdmin() {
  const { admin } = useAuth()
  const lokasi = useLocation()
  if (!admin) return <Navigate to="/admin/login" replace state={{ dari: lokasi.pathname }} />
  return <Outlet />
}
