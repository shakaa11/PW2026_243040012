// app/sekretariat/page.js
export default function SekretariatPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Pusat Kegiatan Mahasiswa (PKM)</h1>
        <p className="mt-2 text-slate-600">
          Informasi lokasi gedung sekretariat bersama dan jadwal pelayanan administrasi kemahasiswaan.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Jam Operasional Sekretariat</h2>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            <li>Senin - Jumat: 08.00 - 17.00 WIB</li>
            <li>Sabtu (Kegiatan Rutin): 08.00 - 15.00 WIB</li>
            <li>Minggu &amp; Hari Libur Nasional: Tutup</li>
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Alamat &amp; Kontak</h2>
          <p className="mt-2 text-sm text-slate-600">
            Gedung PKM Kampus IV Universitas Pasundan, Jl. Dr. Setiabudi No. 193, Bandung 40153.
          </p>
          <p className="mt-2 text-sm font-medium text-indigo-600">
            Email: kemahasiswaan@unpas.ac.id
          </p>
        </div>
      </div>
    </div>
  );
}