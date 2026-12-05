// app/not-found.js
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
      <p className="text-4xl font-bold text-indigo-600">404</p>
      <h1 className="mt-3 text-xl font-bold text-slate-900">Halaman Tidak Ditemukan</h1>
      <Link
        href="/"
        className="mt-5 inline-block rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
}