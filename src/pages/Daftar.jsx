import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { UserPlus } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { AuthKartu, Isian, KolomSandi, PesanGalat, inputAuth, tombolUtama } from '../components/Auth/AuthKartu'

// Registrasi pelanggan: nama, email, no. WhatsApp, kata sandi (sesuai tabel pelanggan di ERD)
export default function Daftar() {
  const { pelanggan, daftarPelanggan } = useAuth()
  const navigate = useNavigate()
  const lokasi = useLocation()
  const tujuan = lokasi.state?.dari ?? '/'

  const [form, setForm] = useState({ nama: '', email: '', no_whatsapp: '', password: '', ulangi: '' })
  const [galat, setGalat] = useState({})
  const [galatUmum, setGalatUmum] = useState('')
  const [proses, setProses] = useState(false)

  if (pelanggan) return <Navigate to={tujuan} replace />

  function ubah(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function periksa() {
    const g = {}
    if (form.nama.trim().length < 3) g.nama = 'Nama minimal 3 karakter.'
    if (!/^(\+62|62|0)8\d{8,12}$/.test(form.no_whatsapp.replace(/[\s-]/g, ''))) {
      g.no_whatsapp = 'Nomor WhatsApp tidak valid (contoh: 0812-3456-7890).'
    }
    if (form.password.length < 8) g.password = 'Kata sandi minimal 8 karakter.'
    if (form.ulangi !== form.password) g.ulangi = 'Kata sandi tidak sama.'
    setGalat(g)
    return Object.keys(g).length === 0
  }

  async function kirim(e) {
    e.preventDefault()
    setGalatUmum('')
    if (!periksa()) return
    setProses(true)
    const hasil = await daftarPelanggan({
      nama: form.nama,
      email: form.email,
      no_whatsapp: form.no_whatsapp,
      password: form.password,
    })
    setProses(false)
    if (hasil.ok) navigate(tujuan, { replace: true })
    else setGalatUmum(hasil.pesan)
  }

  return (
    <AuthKartu
      ikon={UserPlus}
      judul="Buat Akun Baru"
      subjudul="Simpan riwayat pesanan dan lacak pesananmu dengan mudah."
      bawah={
        <p className="font-inter text-xs text-mako">
          Sudah punya akun?{' '}
          <Link to="/masuk" state={lokasi.state} className="font-bold text-pelorous hover:underline">
            Masuk
          </Link>
        </p>
      }
    >
      <form onSubmit={kirim} className="space-y-4" noValidate>
        <PesanGalat>{galatUmum}</PesanGalat>
        <Isian label="Nama Lengkap" galat={galat.nama}>
          <input name="nama" value={form.nama} onChange={ubah} placeholder="Nama sesuai identitas" required className={inputAuth} />
        </Isian>
        <Isian label="Email">
          <input type="email" name="email" value={form.email} onChange={ubah} placeholder="nama@email.com" required className={inputAuth} />
        </Isian>
        <Isian label="No. WhatsApp" galat={galat.no_whatsapp}>
          <input type="tel" name="no_whatsapp" value={form.no_whatsapp} onChange={ubah} placeholder="0812-3456-7890" required className={inputAuth} />
        </Isian>
        <Isian label="Kata Sandi" galat={galat.password}>
          <KolomSandi nilai={form.password} onUbah={ubah} placeholder="Minimal 8 karakter" autoComplete="new-password" />
        </Isian>
        <Isian label="Ulangi Kata Sandi" galat={galat.ulangi}>
          <KolomSandi nilai={form.ulangi} onUbah={ubah} name="ulangi" placeholder="Ketik ulang kata sandi" autoComplete="new-password" />
        </Isian>
        <button type="submit" disabled={proses} className={tombolUtama}>
          {proses ? 'Membuat akun...' : 'Daftar'}
        </button>
      </form>
    </AuthKartu>
  )
}
