import Link from 'next/link';
import './globals.css';

export const metadata = {
  title: 'EventKampus - Modul 4 Praktikum Web',
  description: 'Portal Event & Seminar Mahasiswa berbasis Next.js 16 Route Handlers',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="bg-slate-50 text-slate-900 min-h-screen">
        <nav className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
            <span className="text-lg font-bold text-indigo-950">
              Event<span className="text-indigo-600">Kampus</span>
            </span>
            <div className="flex gap-6 text-sm font-semibold text-slate-700">
              <Link href="/" className="hover:text-indigo-600">
                Daftar Event
              </Link>
              <Link href="/berita" className="hover:text-indigo-600">
                Buletin Artikel (API Publik)
              </Link>
              <Link href="/api/events" target="_blank" className="hover:text-indigo-600">
                JSON API
              </Link>
            </div>
          </div>
        </nav>
        <main className="mx-auto max-w-5xl px-6 py-8">{children}</main>
      </body>
    </html>
  );
}