// app/tentang/page.js
import Link from 'next/link';

export default function TentangPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Tentang UKMHub</h1>
        <p className="mt-2 leading-relaxed text-slate-600">
          UKMHub merupakan sistem direktori digital berbasis Next.js 16 App Router yang
          memudahkan mahasiswa baru maupun mahasiswa aktif untuk mengenal profil,
          jadwal latihan, dan status rekrutmen seluruh Unit Kegiatan Mahasiswa di kampus.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="font-semibold text-slate-900">Alur Pendaftaran Anggota Baru</h2>
        <ol className="mt-3 list-inside list-decimal space-y-2 text-sm text-slate-600">
          <li>Pilih UKM yang diminati melalui halaman Direktori UKM.</li>
          <li>Periksa jadwal latihan rutin dan pastikan status pendaftaran masih dibuka.</li>
          <li>Klik tombol <strong>Ajukan Minat Bergabung</strong> pada halaman detail UKM.</li>
          <li>Datang ke sekretariat UKM terkait dengan membawa Kartu Tanda Mahasiswa (KTM).</li>
        </ol>
      </div>

      <Link
        href="/ukm"
        className="inline-block rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
      >
        Mulai Cari UKM
      </Link>
    </div>
  );
}