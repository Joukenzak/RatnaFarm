import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ChevronRight, PackageSearch, ShoppingBag } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { usePesanan } from '../context/PesananContext'
import { STATUS_LABEL, STATUS_BAYAR_LABEL, totalPesanan } from '../data/pesanan'
import { cariProduk } from '../data/produk'
import { rupiah, tanggalPanjang } from '../utils/format'

export const warnaStatus = {
  proses: 'bg-pelorous/15 text-pelorous',
  pengiriman: 'bg-amber-100 text-amber-700',
  selesai: 'bg-chateau/15 text-chateau',
}

const tab = [
  { id: 'semua', label: 'Semua' },
  { id: 'proses', label: 'Diproses' },
  { id: 'pengiriman', label: 'Pengiriman' },
  { id: 'selesai', label: 'Selesai' },
]

// Riwayat pesanan pelanggan yang sudah login.
// CATATAN BACKEND: sekarang semua pesanan di browser ditampilkan. Setelah ada API,
// ambil hanya pesanan milik pelanggan (pesanan.id_pelanggan = akun yang login).
export default function Riwayat() {
  const { pelanggan } = useAuth()
  const { semua } = usePesanan()
  const [aktif, setAktif] = useState('semua')

  const daftar = [...semua]
    .sort((a, b) => new Date(b.dibuat) - new Date(a.dibuat))
    .filter((p) => aktif === 'semua' || p.status === aktif)

  return (
    <div className="min-h-[70vh] bg-zumthor">
      <div className="mx-auto max-w-4xl px-4 py-8 md:px-8">
        <Link to="/produk" aria-label="Kembali ke katalog" className="inline-flex text-zodiac">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="mt-3 font-jakarta text-3xl font-extrabold text-zodiac md:text-4xl">Riwayat Pesanan</h1>
        <p className="mt-2 font-inter text-sm text-mako">
          Halo, <span className="font-semibold text-zodiac">{pelanggan?.nama}</span>. Berikut pesanan yang pernah kamu buat.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {tab.map((t) => (
            <button
              key={t.id}
              onClick={() => setAktif(t.id)}
              className={`rounded-full px-4 py-1.5 font-jakarta text-xs font-bold transition ${
                aktif === t.id ? 'bg-zodiac text-white' : 'bg-white text-zodiac hover:bg-white/70'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {daftar.length === 0 ? (
          <div className="mt-6 flex flex-col items-center rounded-2xl bg-white p-10 text-center shadow-sm">
            <PackageSearch size={36} className="text-pelorous" />
            <p className="mt-3 font-jakarta text-base font-extrabold text-zodiac">Belum ada pesanan</p>
            <p className="mt-1 font-inter text-xs text-mako">Pesanan yang kamu buat akan muncul di sini.</p>
            <Link
              to="/produk"
              className="mt-5 flex items-center gap-2 rounded-lg bg-zodiac px-5 py-2.5 font-jakarta text-xs font-bold text-white hover:brightness-125"
            >
              <ShoppingBag size={14} /> Mulai Belanja
            </Link>
          </div>
        ) : (
          <ul className="mt-6 space-y-4">
            {daftar.map((p) => (
              <li key={p.kode}>
                <Link
                  to={`/riwayat/${p.kode}`}
                  className="block rounded-2xl bg-white p-5 shadow-sm transition hover:shadow-md"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-jakarta text-base font-extrabold text-zodiac">#{p.kode}</p>
                      <p className="font-inter text-[11px] text-mako">{tanggalPanjang(p.dibuat)}</p>
                    </div>
                    <span className={`rounded-full px-3 py-1 font-jakarta text-[10px] font-bold ${warnaStatus[p.status]}`}>
                      {STATUS_LABEL[p.status]}
                    </span>
                  </div>

                  <p className="mt-3 font-inter text-xs text-mako">
                    {p.items.map((i) => `${cariProduk(i.slug)?.nama ?? i.slug} (${i.kg} kg)`).join(', ')}
                  </p>

                  <div className="mt-3 flex items-center justify-between border-t border-zumthor pt-3">
                    <div>
                      <p className="font-inter text-[10px] text-mako">
                        {STATUS_BAYAR_LABEL[p.statusBayar]}
                      </p>
                      <p className="font-jakarta text-sm font-extrabold text-zodiac">{rupiah(totalPesanan(p))}</p>
                    </div>
                    <span className="flex items-center gap-1 font-jakarta text-xs font-bold text-pelorous">
                      Lihat Detail <ChevronRight size={14} />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
