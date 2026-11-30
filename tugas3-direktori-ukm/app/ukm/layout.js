// app/ukm/layout.js
export default function UkmLayout({ children }) {
  return (
    <section className="space-y-6">
      <div className="rounded-xl border border-indigo-200 bg-indigo-50 px-5 py-4">
        <p className="text-sm font-semibold text-indigo-950">
          Periode Open Recruitment (Oprec) Semester Ganjil 2026/2027 Dibuka!
        </p>
        <p className="mt-1 text-xs text-indigo-800">
          Setiap mahasiswa aktif diperbolehkan mendaftar maksimal 2 UKM. Pastikan
          jadwal latihan tidak bentrok dengan jadwal perkuliahan.
        </p>
      </div>
      {children}
    </section>
  );
}