import { NextResponse } from "next/server";
import { readStore, writeStore } from "@/lib/store";
import type { VillaEventBooking } from "@/types";

export async function GET() {
  const db = await readStore();
  return NextResponse.json({ events: db.events });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<VillaEventBooking>;
    if (!body.kind || !body.name || !body.phone || !body.date) {
      return NextResponse.json(
        { error: "Jenis reservasi, nama, kontak, dan tanggal wajib diisi." },
        { status: 400 }
      );
    }

    const db = await readStore();
    const booking: VillaEventBooking = {
      id: `evt-${Date.now()}`,
      kind: body.kind,
      name: body.name.trim(),
      phone: body.phone.trim(),
      date: body.date,
      timeSlot: body.timeSlot || "Menyesuaikan",
      guests: Math.max(1, Number(body.guests || 2)),
      notes: body.notes?.trim() || undefined,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    db.events.unshift(booking);
    await writeStore(db);
    return NextResponse.json({ event: booking }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Gagal menyimpan reservasi." },
      { status: 400 }
    );
  }
}
