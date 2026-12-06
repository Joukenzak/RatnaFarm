import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { LogIn } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { AuthKartu, Isian, KolomSandi, PesanGalat, inputAuth, tombolUtama } from '../components/Auth/AuthKartu'

// Login pelanggan (opsional: pelanggan tetap bisa checkout tanpa akun)
export default function Masuk() {
  const { pelanggan, masukPelanggan } = useAuth()
  const navigate = useNavigate()
  const lokasi = useLocation()
  const tujuan = lokasi.state?.dari ?? '/'

  const [form, setForm] = useState({ email: '', password: '' })
  const [galat, setGalat] = useState('')
  const [proses, setProses] = useState(false)

  if (pelanggan) return <Navigate to={tujuan} replace />

  function ubah(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function kirim(e) {
    e.preventDefault()
    setGalat('')
    setProses(true)
    const hasil = await masukPelanggan(form.email, form.password)
    setProses(false)
    if (hasil.ok) navigate(tujuan, { replace: true })
    else setGalat(hasil.pesan)
  }

  return (
    <AuthKartu
      ikon={LogIn}
      judul="Masuk ke Akun"
      subjudul="Masuk untuk melihat riwayat pesanan. Belanja tanpa akun tetap bisa."
      bawah={
        <div className="space-y-2 font-inter text-xs text-mako">
          <p>
            Belum punya akun?{' '}
            <Link to="/daftar" state={lokasi.state} className="font-bold text-pelorous hover:underline">
              Daftar sekarang
            </Link>
          </p>
          <p>
            <Link to="/produk" className="font-semibold text-zodiac hover:underline">
              Lanjut belanja tanpa login
            </Link>
          </p>
        </div>
      }
    >
      <form onSubmit={kirim} className="space-y-4">
        <PesanGalat>{galat}</PesanGalat>
        <Isian label="Email">
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={ubah}
            placeholder="nama@email.com"
            autoComplete="email"
            required
            className={inputAuth}
          />
        </Isian>
        <Isian label="Kata Sandi">
          <KolomSandi nilai={form.password} onUbah={ubah} autoComplete="current-password" />
        </Isian>
        <button type="submit" disabled={proses} className={tombolUtama}>
          {proses ? 'Memeriksa...' : 'Masuk'}
        </button>
        <p className="text-center font-inter text-[11px] text-mako/70">
          Akun contoh: user1@gmail.com / user12345
        </p>
      </form>
    </AuthKartu>
  )
}
