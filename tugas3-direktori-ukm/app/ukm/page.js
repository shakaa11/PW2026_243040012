// app/ukm/page.js
import { daftarUkm } from '@/data/ukm';
import FilterUkm from '@/components/FilterUkm';

export default function DirektoriUkmPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Direktori Unit Kegiatan Mahasiswa</h1>
      <p className="mt-1 text-sm text-slate-600">
        Gunakan filter kategori di bawah untuk menemukan UKM sesuai minat dan bakatmu.
      </p>
      <FilterUkm daftarUkm={daftarUkm} />
    </div>
  );
}