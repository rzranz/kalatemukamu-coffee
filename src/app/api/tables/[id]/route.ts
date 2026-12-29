import { NextResponse } from "next/server";
import { readStore, writeStore } from "@/lib/store";
import type { TableSeat } from "@/types";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const body = (await request.json()) as Partial<TableSeat>;
  const db = await readStore();
  const idx = db.tables.findIndex((t) => t.id === id);

  if (idx === -1) {
    return NextResponse.json({ error: "Meja tidak ditemukan." }, { status: 404 });
  }

  db.tables[idx] = { ...db.tables[idx], ...body, id: db.tables[idx].id };
  await writeStore(db);
  return NextResponse.json({ table: db.tables[idx] });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const db = await readStore();
  const next = db.tables.filter((t) => t.id !== id);
  if (next.length === db.tables.length) {
    return NextResponse.json({ error: "Meja tidak ditemukan." }, { status: 404 });
  }
  db.tables = next;
  await writeStore(db);
  return NextResponse.json({ ok: true });
}
