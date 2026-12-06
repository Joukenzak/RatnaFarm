# Catatan: fitur yang ditambahkan (auth, riwayat, admin)

Semua data masih dummy (localStorage). Akun uji:
- Pelanggan: user1@gmail.com / user12345  (atau daftar baru di /daftar)
- Admin: admin / admin123  (atau marketing / marketing123)

## Rute baru
User: /masuk, /daftar, /riwayat, /riwayat/:kode (riwayat wajib login)
Admin: /admin/login, /admin, /admin/pesanan, /admin/pesanan/:kode, /admin/produk, /admin/laporan, /admin/alert, /admin/faq

## File baru
- src/services/authService.js  -> ganti isi fungsinya dengan fetch ke API backend
- src/context/AuthContext.jsx, AdminContext.jsx -> pusat data; fungsi aksi diganti panggilan API
- src/components/Auth/, src/components/Admin/, src/pages/admin/, src/pages/{Masuk,Daftar,Riwayat,DetailRiwayat}.jsx
- src/data/adminData.js, src/utils/{adapterPesanan,laporan}.js, src/hooks/useLocalStorage.js

## File lama yang disentuh (seminimal mungkin)
- src/main.jsx: tambah AuthProvider dan AdminProvider
- src/App.jsx: tambah rute; Navbar/Footer/ChatCS disembunyikan di /admin
- src/components/MenuAkun.jsx: dihubungkan ke login (sebelumnya placeholder "User 1")
File lain (Beranda, Produk, Keranjang, Checkout, Lacak, dst.) TIDAK diubah.

## Yang perlu dibahas dengan tim BE / teman FE
- Admin membaca pesanan hasil Checkout lewat adapter (utils/adapterPesanan.js) karena bentuk datanya beda dengan ERD.
- Perubahan status/stok di admin belum memengaruhi halaman Lacak Pesanan dan katalog pelanggan (masih data dummy terpisah).
- Tombol "Mode simulasi" di detail pesanan admin hanya untuk uji; hapus saat Midtrans tersambung.
