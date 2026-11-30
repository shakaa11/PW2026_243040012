// app/buku/page.tsx
import Link from 'next/link';

const daftarBuku = [
  {
    id: '1',
    judul: 'Clean Code',
    penulis: 'Robert C. Martin',
    tahun: 2008,
    ringkasan: 'Panduan praktis menulis kode rapi, mudah dibaca, dan maintainable.',
    kategori: 'Pemrograman',
    status: 'Tersedia',
    ikon: '📘',
  },
  {
    id: '2',
    judul: 'The Pragmatic Programmer',
    penulis: 'David Thomas & Andrew Hunt',
    tahun: 2019,
    ringkasan: 'Kumpulan prinsin dan kebiasaan kerja agar berkembang dari pemula.',
    kategori: 'Pemrograman',
    status: 'Tersedia',
    ikon: '📕',
  },
   {
    id: '3',
    judul: "Eloquent JavaScript",
    penulis: 'Marijn Haverbeke',
    tahun: 2024,
    ringkasan: 'Membahas dasar sampai konsep modern dalam pemrograman JavaScript.',
    kategori: 'Web',
    status: 'Tersedia',
    ikon: '📗',
  },
   {
    id: '4',
    judul: "Don't Make Me Think",
    penulis: 'Steve Krug',
    tahun: 2014,
    ringkasan: 'Penjelasan ringan tentang cara merancang antarmuka yang user-friendly.',
    kategori: 'UI/UX',
    status: 'Tersedia',
    ikon: '📙',
  },
   {
    id: '5',
    judul: "Designing Data-Intensive Applications",
    penulis: 'Martin Kleppmann',
    tahun: 2017,
    ringkasan: 'Referensi Lengkap mengenai arsitektur database, sistem distribusi, dan teknologi terkini.',
    kategori: 'Sistem',
    status: 'Dipinjam',
    ikon: '📔',
  },
  {
    id: '6',
    judul: "Atomic Habits",
    penulis: 'James Clear',
    tahun: 2018,
    ringkasan: 'Cara membangun kebiasaan kecil yang konsisten untuk mencapai tujuan jangka panjang.',
    kategori: 'Umum',
    status: 'Tersedia',
    ikon: '📖',
  },
  
];


export default function KatalogBukuPage() {
return (
<div>
<h1 className="text-2xl font-bold text-slate-900">Katalog Buku</h1>
<p className="mt-1 text-sm text-slate-600">
Pilih salah satu buku di bawah untuk melihat ringkasan dan lokasi raknya.
</p>
<div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
{daftarBuku.map((buku) => (
<div
key={buku.id}
className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:borderslate-400"
><div>
<div className="flex items-center justify-between">
<span className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-2xl">
{buku.ikon}
</span>
<span
className={`rounded-full px-2.5 py-1 text-xs font-medium ${
buku.status === 'Tersedia'
? 'bg-emerald-100 text-emerald-800'
: 'bg-amber-100 text-amber-800'
}`}
>
{buku.status}
</span>
</div>
<h2 className="mt-4 text-lg font-semibold text-slate-900">
{buku.judul}
</h2>
<p className="mt-0.5 text-xs text-slate-500">
{buku.penulis} ({buku.tahun})
</p>
<p className="mt-2 line-clamp-2 text-sm text-slate-600">
{buku.ringkasan}
</p>
</div>
<div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
<span className="text-xs font-medium text-slate-500">
{buku.kategori}
</span>
<Link
href={`/buku/${buku.id}`}
className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800"
>
Lihat Detail
</Link>
</div>
</div>
))}
</div>
</div>
);
}