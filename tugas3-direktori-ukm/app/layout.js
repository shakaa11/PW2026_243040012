// app/layout.js
import { Geist } from 'next/font/google';
import Navbar from '@/components/Navbar';
import './globals.css';

const geistSans = Geist({
  subsets: ['latin'],
});

export const metadata = {
  title: 'UKMHub - Direktori Unit Kegiatan Mahasiswa',
  description: 'Portal informasi dan pendaftaran Unit Kegiatan Mahasiswa berbasis Next.js 16.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${geistSans.className} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Navbar />
        <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-8">
          {children}
        </main>
        <footer className="border-t border-slate-200 bg-white py-5 text-center text-sm text-slate-500">
          UKMHub &copy; 2026 - Tugas Terstruktur Modul 3 Praktikum Pemrograman Web
        </footer>
      </body>
    </html>
  );
}