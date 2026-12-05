// app/inspirasi/[id]/page.js
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function DetailResepPage({ params }) {
  const { id } = await params;

  const res = await fetch(`https://dummyjson.com/recipes/${id}`, {
    cache: 'no-store',
  });

  if (res.status === 404 || !res.ok) {
    notFound();
  }

  const resep = await res.json();

  if (!resep || !resep.id) {
    notFound();
  }

  return (
    <section className="space-y-6">
      <Link
        href="/inspirasi"
        className="inline-block text-sm font-semibold text-stone-800 hover:underline"
      >
        &larr; Kembali ke Daftar Inspirasi Resep
      </Link>

      <article className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-4">
          <div>
            <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700">
              {resep.cuisine} &middot; {resep.difficulty}
            </span>
            <h1 className="mt-2 text-2xl font-bold text-stone-900">{resep.name}</h1>
          </div>
          <div className="text-right text-sm text-stone-600">
            <p className="font-bold text-stone-900">Rating: {resep.rating} / 5</p>
            <p className="text-xs">Waktu Persiapan: {resep.prepTimeMinutes} menit</p>
          </div>
        </div>

        <div>
          <h2 className="text-base font-bold text-stone-900">Daftar Bahan (Ingredients):</h2>
          <ul className="mt-3 list-inside list-disc space-y-1.5 text-sm text-stone-700">
            {resep.ingredients?.map((bahan, index) => (
              <li key={index}>{bahan}</li>
            ))}
          </ul>
        </div>

        {resep.instructions && (
          <div className="rounded-xl bg-stone-50 p-4">
            <h3 className="text-sm font-bold text-stone-900">Langkah Pembuatan:</h3>
            <ol className="mt-2 list-inside list-decimal space-y-1 text-xs leading-relaxed text-stone-600">
              {resep.instructions.map((langkah, idx) => (
                <li key={idx}>{langkah}</li>
              ))}
            </ol>
          </div>
        )}
      </article>
    </section>
  );
}