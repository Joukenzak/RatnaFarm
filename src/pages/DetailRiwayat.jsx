import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, MapPin, Truck, Wallet, Clock, PackageSearch } from 'lucide-react'
import { usePesanan } from '../context/PesananContext'
import { BAYAR_LABEL, STATUS_BAYAR_LABEL, STATUS_LABEL, totalPesanan } from '../data/pesanan'
import { cariProduk } from '../data/produk'
import { rupiah, tanggalPanjang, jamWib } from '../utils/format'
import { warnaStatus } from './Riwayat'

function Baris({ ikon: Ikon, judul, children }) {
  return (
    <div className="flex gap-3">
      <Ikon size={16} className="mt-0.5 shrink-0 text-pelorous" />
      <div>
        <p className="font-jakarta text-[10px] font-bold uppercase tracking-wide text-mako">{judul}</p>
        <div className="mt-0.5 font-inter text-sm text-zodiac">{children}</div>
      </div>
    </div>
  )
}

export default function DetailRiwayat() {
  const { kode } = useParams()
  const { cariPesanan } = usePesanan()
  const p = cariPesanan(kode)

  if (!p) {
    return (
      <div className="min-h-[70vh] bg-zumthor px-4 py-16 text-center">
        <p className="font-jakarta text-xl font-extrabold text-zodiac">Pesanan tidak ditemukan</p>
        <Link to="/riwayat" className="mt-4 inline-block font-jakarta text-sm font-bold text-pelorous hover:underline">
          Kembali ke riwayat
        </Link>
      </div>
    )
  }

  const subtotal = p.items.reduce((j, i) => j + i.hargaPerKg * i.kg, 0)
  const adaMarinasi = p.items.some((i) => i.slug.includes('marinasi'))

  return (
    <div className="min-h-[70vh] bg-zumthor">
      <div className="mx-auto max-w-4xl px-4 py-8 md:px-8">
        <Link to="/riwayat" aria-label="Kembali ke riwayat" className="inline-flex text-zodiac">
          <ArrowLeft size={20} />
        </Link>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-jakarta text-3xl font-extrabold text-zodiac">#{p.kode}</h1>
            <p className="font-inter text-xs text-mako">
              Dibuat {tanggalPanjang(p.dibuat)}, {jamWib(p.dibuat)}
            </p>
          </div>
          <span className={`rounded-full px-4 py-1.5 font-jakarta text-xs font-bold ${warnaStatus[p.status]}`}>
            {STATUS_LABEL[p.status]}
          </span>
        </div>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <section className="rounded-2xl bg-white p-5 shadow-sm md:p-6">
            <h2 className="font-jakarta text-base font-extrabold text-zodiac">Item Pesanan</h2>
            <ul className="mt-4 divide-y divide-zumthor">
              {p.items.map((i) => (
                <li key={i.slug + i.varian} className="flex items-start justify-between gap-4 py-3">
                  <div>
                    <p className="font-jakarta text-sm font-bold text-zodiac">{cariProduk(i.slug)?.nama ?? i.slug}</p>
                    <p className="font-inter text-[11px] text-mako">{i.varian}</p>
                    <p className="mt-1 font-inter text-[11px] text-mako">
                      {i.kg} kg × {rupiah(i.hargaPerKg)}
                    </p>
                  </div>
                  <p className="font-jakarta text-sm font-extrabold text-zodiac">{rupiah(i.hargaPerKg * i.kg)}</p>
                </li>
              ))}
            </ul>

            <dl className="mt-3 space-y-1.5 border-t border-zumthor pt-4 font-inter text-sm">
              <div className="flex justify-between text-mako">
                <dt>Subtotal</dt>
                <dd>{rupiah(subtotal)}</dd>
              </div>
              <div className="flex justify-between text-mako">
                <dt>Ongkir</dt>
                <dd>{p.ongkir === 0 ? 'Gratis' : rupiah(p.ongkir)}</dd>
              </div>
              <div className="flex justify-between font-jakarta text-base font-extrabold text-zodiac">
                <dt>Total</dt>
                <dd>{rupiah(totalPesanan(p))}</dd>
              </div>
            </dl>

            {adaMarinasi && (
              <p className="mt-4 rounded-xl bg-pelorous/10 px-4 py-3 font-inter text-xs text-zodiac">
                <span className="font-bold">Pre-Order 1 hari:</span> varian marinasi diproses 1 hari setelah
                pembayaran lunas. Item segar di pesanan yang sama dikirim bersamaan.
              </p>
            )}
          </section>

          <aside className="space-y-4 rounded-2xl bg-white p-5 shadow-sm md:p-6">
            <Baris ikon={Wallet} judul="Pembayaran">
              {BAYAR_LABEL[p.metodeBayar]} · {STATUS_BAYAR_LABEL[p.statusBayar]}
            </Baris>
            <Baris ikon={Truck} judul="Metode Terima">
              {p.metodeTerima === 'diantar' ? 'Diantar' : 'Ambil sendiri'}
            </Baris>
            <Baris ikon={MapPin} judul={`Penerima: ${p.penerima.nama}`}>
              <p>{p.penerima.alamat}</p>
              <p className="text-xs text-mako">{p.penerima.whatsapp}</p>
            </Baris>
            <Baris ikon={Clock} judul="Estimasi">
              {p.estimasi}
            </Baris>

            <Link
              to={`/lacak-pesanan?kode=${p.kode}`}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-zodiac px-4 py-2.5 font-jakarta text-xs font-bold text-white hover:brightness-125"
            >
              <PackageSearch size={14} /> Lacak Pesanan
            </Link>
          </aside>
        </div>
      </div>
    </div>
  )
}
