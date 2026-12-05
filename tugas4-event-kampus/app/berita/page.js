import Link from 'next/link';

export default async function HalamanBeritaKampus() {
  const res = await fetch('https://dummyjson.com/posts?limit=6', {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Gagal mengambil artikel dari API publik DummyJSON Posts.');
  }

  const hasil = await res.json();
  const daftarArtikel = hasil.posts;

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Buletin &amp; Wawasan Mahasiswa (API Publik)
          </h1>
          <p className="text-sm text-slate-600">
            Data artikel diambil langsung di Server Component dari dummyjson.com/posts.
          </p>
        </div>
        <Link href="/" className="text-sm font-semibold text-indigo-600 hover:underline">
          &larr; Kembali ke Manajemen Event
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {daftarArtikel.map((artikel) => (
          <article
            key={artikel.id}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs"
          >
            <div className="flex flex-wrap gap-1.5">
              {artikel.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700"
                >
                  #{tag}
                </span>
              ))}
            </div>
            <h2 className="mt-2 text-base font-bold text-slate-900">{artikel.title}</h2>
            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
              {artikel.body}
            </p>
            <p className="mt-3 text-xs font-medium text-slate-400">
              Dilihat {artikel.views} kali &middot; Disukai {artikel.reactions?.likes || 0} mahasiswa
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}