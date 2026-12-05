const dataAwal = [
  { id: 1, judul: 'Workshop Next.js 16 & Fullstack API', kategori: 'Teknologi', tanggal: '2026-12-10', kuota: 80, dibuka: true },
  { id: 2, judul: 'Seminar Nasional Kewirausahaan Digital', kategori: 'Seminar', tanggal: '2026-12-15', kuota: 150, dibuka: true },
  { id: 3, judul: 'Turnamen Futsal Antar Fakultas', kategori: 'Olahraga', tanggal: '2026-12-20', kuota: 32, dibuka: false },
];

if (!globalThis.daftarEventStore) {
  globalThis.daftarEventStore = [...dataAwal];
}

export function getSemuaEvent() {
  return globalThis.daftarEventStore;
}

export function setSemuaEvent(daftarBaru) {
  globalThis.daftarEventStore = daftarBaru;
}