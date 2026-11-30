// components/TombolGabung.jsx
'use client';

import { useState } from 'react';

export default function TombolGabung({ namaUkm, statusOprec }) {
  const [terdaftar, setTerdaftar] = useState(false);
  const [jumlahPendaftar, setJumlahPendaftar] = useState(24);

  const isTutup = statusOprec !== 'Buka Pendaftaran';

  function handleDaftar() {
    if (isTutup) return;
    if (terdaftar) {
      setTerdaftar(false);
      setJumlahPendaftar((prev) => prev - 1);
    } else {
      setTerdaftar(true);
      setJumlahPendaftar((prev) => prev + 1);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-4">
      <button
        type="button"
        disabled={isTutup}
        onClick={handleDaftar}
        className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition ${
          isTutup
            ? 'cursor-not-allowed bg-slate-200 text-slate-500'
            : terdaftar
            ? 'cursor-pointer bg-emerald-600 text-white hover:bg-emerald-700'
            : 'cursor-pointer bg-indigo-600 text-white hover:bg-indigo-700'
        }`}
      >
        {isTutup
          ? 'Pendaftaran Ditutup'
          : terdaftar
          ? '✓ Terdaftar sebagai Calon Anggota'
          : '+ Ajukan Minat Bergabung'}
      </button>

      <span className="text-sm text-slate-600">
        <strong>{jumlahPendaftar}</strong> mahasiswa berminat bergabung di{' '}
        <strong>{namaUkm}</strong>
      </span>
    </div>
  );
}