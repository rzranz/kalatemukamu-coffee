import { NextResponse } from "next/server";
import { readStore, writeStore } from "@/lib/store";
import type { VillaEventBooking } from "@/types";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const body = (await request.json()) as Partial<VillaEventBooking>;
  const db = await readStore();
  const idx = db.events.findIndex((e) => e.id === id);

  if (idx === -1) {
    return NextResponse.json({ error: "Reservasi tidak ditemukan." }, { status: 404 });
  }

  db.events[idx] = { ...db.events[idx], ...body, id: db.events[idx].id };
  await writeStore(db);
  return NextResponse.json({ event: db.events[idx] });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const db = await readStore();
  const next = db.events.filter((e) => e.id !== id);
  if (next.length === db.events.length) {
    return NextResponse.json({ error: "Reservasi tidak ditemukan." }, { status: 404 });
  }
  db.events = next;
  await writeStore(db);
  return NextResponse.json({ ok: true });
}
