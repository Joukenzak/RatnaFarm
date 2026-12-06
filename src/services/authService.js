// LAPISAN API SEMENTARA (dummy, berbasis localStorage).
// Semua fungsi dibuat async dan mengembalikan { ok, ... } supaya saat backend
// siap, cukup isi fungsi ini dengan fetch ke API. Halaman tidak perlu diubah.
//
// Akun contoh:
//   Pelanggan : user1@gmail.com / user12345
//   Admin     : admin / admin123
// Catatan: password di sini disimpan polos HANYA untuk dummy. Di backend wajib
// disimpan sebagai hash (kolom password_hash di ERD).

const KUNCI_PELANGGAN = 'ratna-farm-akun-pelanggan'

const pelangganAwal = [
  {
    id_pelanggan: 1,
    nama: 'User 1',
    email: 'user1@gmail.com',
    no_whatsapp: '081298432210',
    password: 'user12345',
  },
]

const adminAkun = [
  { id_admin: 1, nama: 'Admin Ratna Farm', username: 'admin', password: 'admin123', peran: 'CEO' },
  { id_admin: 2, nama: 'Staf Marketing', username: 'marketing', password: 'marketing123', peran: 'Staf Marketing' },
]

function bacaPelanggan() {
  try {
    const data = JSON.parse(localStorage.getItem(KUNCI_PELANGGAN))
    if (Array.isArray(data) && data.length > 0) return data
  } catch {
    // abaikan
  }
  return pelangganAwal
}

function simpanPelanggan(daftar) {
  try {
    localStorage.setItem(KUNCI_PELANGGAN, JSON.stringify(daftar))
  } catch {
    // abaikan
  }
}

// Data yang boleh disimpan di sesi (tanpa password)
const tanpaPassword = ({ password: _password, ...sisanya }) => sisanya

export async function loginPelanggan(email, password) {
  const akun = bacaPelanggan().find((a) => a.email.toLowerCase() === email.trim().toLowerCase())
  if (!akun || akun.password !== password) {
    return { ok: false, pesan: 'Email atau kata sandi salah.' }
  }
  return { ok: true, pengguna: tanpaPassword(akun) }
}

export async function registrasiPelanggan({ nama, email, no_whatsapp, password }) {
  const daftar = bacaPelanggan()
  if (daftar.some((a) => a.email.toLowerCase() === email.trim().toLowerCase())) {
    return { ok: false, pesan: 'Email sudah terdaftar. Silakan masuk.' }
  }
  const baru = {
    id_pelanggan: Math.max(0, ...daftar.map((a) => a.id_pelanggan)) + 1,
    nama: nama.trim(),
    email: email.trim(),
    no_whatsapp: no_whatsapp.trim(),
    password,
  }
  simpanPelanggan([...daftar, baru])
  return { ok: true, pengguna: tanpaPassword(baru) }
}

export async function loginAdmin(username, password) {
  const akun = adminAkun.find((a) => a.username === username.trim())
  if (!akun || akun.password !== password) {
    return { ok: false, pesan: 'Username atau kata sandi salah.' }
  }
  return { ok: true, admin: tanpaPassword(akun) }
}
