// components/FilterUkm.jsx
'use client';

import { useState } from 'react';
import Link from 'next/link';

const daftarKategori = [
  'Semua',
  'Teknologi',
  'Seni & Budaya',
  'Olahraga & Alam',
  'Media & Penalaran',
];

export default function FilterUkm({ daftarUkm }) {
  const [kategoriAktif, setKategoriAktif] = useState('Semua');

  const ukmTersaring =
    kategoriAktif === 'Semua'
      ? daftarUkm
      : daftarUkm.filter((ukm) => ukm.kategori === kategoriAktif);

  return (
    <div>
      <div className="mt-5 flex flex-wrap gap-2">
        {daftarKategori.map((kategori) => (
          <button
            key={kategori}
            type="button"
            onClick={() => setKategoriAktif(kategori)}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              kategoriAktif === kategori
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            {kategori}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {ukmTersaring.map((ukm) => (
          <div
            key={ukm.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-2xs transition hover:border-indigo-300"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-50 text-2xl">
                  {ukm.ikon}
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    ukm.statusOprec === 'Buka Pendaftaran'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-rose-100 text-rose-800'
                  }`}
                >
                  {ukm.statusOprec}
                </span>
              </div>

              <h2 className="mt-4 text-lg font-semibold text-slate-900">
                {ukm.nama}
              </h2>
              <p className="mt-1 text-xs font-medium text-indigo-600">
                {ukm.kategori}
              </p>
              <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                {ukm.deskripsi}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="text-xs text-slate-500">{ukm.jadwalLatihan.split(',')[0]}</span>
              <Link
                href={`/ukm/${ukm.id}`}
                className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-600"
              >
                Detail UKM
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}