// app/api/menu/[id]/route.js
import { NextResponse } from 'next/server';
import { getSemuaMenu, setSemuaMenu } from '@/lib/menuStore';

export async function GET(request, { params }) {
  const { id } = await params;
  const menu = getSemuaMenu().find((m) => m.id === Number(id));

  if (!menu) {
    return NextResponse.json(
      { pesan: `Menu dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  return NextResponse.json({ data: menu }, { status: 200 });
}

export async function PATCH(request, { params }) {
  const { id } = await params;
  const menu = getSemuaMenu().find((m) => m.id === Number(id));

  if (!menu) {
    return NextResponse.json(
      { pesan: `Menu dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  try {
    const body = await request.json();

    if (typeof body.tersedia === 'boolean') {
      menu.tersedia = body.tersedia;
    }
    if (body.harga !== undefined) {
      const hargaBaru = Number(body.harga);
      if (isNaN(hargaBaru) || hargaBaru <= 0) {
        return NextResponse.json(
          { pesan: 'Harga baru harus berupa angka lebih dari 0.' },
          { status: 400 }
        );
      }
      menu.harga = hargaBaru;
    }

    return NextResponse.json(
      { pesan: 'Data menu berhasil diperbarui.', data: menu },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ pesan: 'Format JSON tidak valid.' }, { status: 400 });
  }
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  const daftarMenu = getSemuaMenu();
  const ada = daftarMenu.some((m) => m.id === Number(id));

  if (!ada) {
    return NextResponse.json(
      { pesan: `Menu dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  setSemuaMenu(daftarMenu.filter((m) => m.id !== Number(id)));
  return NextResponse.json(
    { pesan: `Menu dengan ID ${id} berhasil dihapus.` },
    { status: 200 }
  );
}