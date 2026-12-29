import { NextResponse } from "next/server";
import { readStore, writeStore } from "@/lib/store";
import type { StoreInfo } from "@/types";

export async function GET() {
  const db = await readStore();
  return NextResponse.json({ store: db.store });
}

export async function PATCH(request: Request) {
  try {
    const body = (await request.json()) as Partial<StoreInfo>;
    const db = await readStore();
    db.store = { ...db.store, ...body };
    await writeStore(db);
    return NextResponse.json({ store: db.store });
  } catch {
    return NextResponse.json({ error: "Gagal memperbarui info toko." }, { status: 400 });
  }
}
