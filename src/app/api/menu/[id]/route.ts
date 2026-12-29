import { NextResponse } from "next/server";
import { readStore, writeStore } from "@/lib/store";
import type { MenuItem } from "@/types";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const body = (await request.json()) as Partial<MenuItem>;
  const db = await readStore();
  const idx = db.menu.findIndex((item) => item.id === id);

  if (idx === -1) {
    return NextResponse.json({ error: "Menu tidak ditemukan." }, { status: 404 });
  }

  db.menu[idx] = {
    ...db.menu[idx],
    ...body,
    id: db.menu[idx].id,
  };
  await writeStore(db);
  return NextResponse.json({ item: db.menu[idx] });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const db = await readStore();
  const nextMenu = db.menu.filter((item) => item.id !== id);
  if (nextMenu.length === db.menu.length) {
    return NextResponse.json({ error: "Menu tidak ditemukan." }, { status: 404 });
  }
  db.menu = nextMenu;
  await writeStore(db);
  return NextResponse.json({ ok: true });
}
