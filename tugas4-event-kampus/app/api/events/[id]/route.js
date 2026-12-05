import { NextResponse } from 'next/server';
import { getSemuaEvent, setSemuaEvent } from '@/lib/eventStore';

export async function GET(request, { params }) {
  const { id } = await params;
  const event = getSemuaEvent().find((e) => e.id === Number(id));

  if (!event) {
    return NextResponse.json({ pesan: `Event dengan ID ${id} tidak ditemukan.` }, { status: 404 });
  }
  return NextResponse.json({ data: event }, { status: 200 });
}

export async function PATCH(request, { params }) {
  const { id } = await params;
  const event = getSemuaEvent().find((e) => e.id === Number(id));

  if (!event) {
    return NextResponse.json({ pesan: `Event dengan ID ${id} tidak ditemukan.` }, { status: 404 });
  }

  try {
    const body = await request.json();
    if (typeof body.dibuka === 'boolean') event.dibuka = body.dibuka;
    if (body.kuota !== undefined) {
      const kuotaBaru = Number(body.kuota);
      if (isNaN(kuotaBaru) || kuotaBaru <= 0) {
        return NextResponse.json({ pesan: 'Kuota peserta harus berupa angka lebih dari 0.' }, { status: 400 });
      }
      event.kuota = kuotaBaru;
    }
    return NextResponse.json({ pesan: 'Data event berhasil diperbarui.', data: event }, { status: 200 });
  } catch {
    return NextResponse.json({ pesan: 'Format JSON tidak valid.' }, { status: 400 });
  }
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  const daftarEvent = getSemuaEvent();
  const ada = daftarEvent.some((e) => e.id === Number(id));

  if (!ada) {
    return NextResponse.json({ pesan: `Event dengan ID ${id} tidak ditemukan.` }, { status: 404 });
  }

  setSemuaEvent(daftarEvent.filter((e) => e.id !== Number(id)));
  return NextResponse.json({ pesan: `Event dengan ID ${id} berhasil dihapus.` }, { status: 200 });
}