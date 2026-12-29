import { NextResponse } from "next/server";
import { readStore, writeStore } from "@/lib/store";
import type { TableSeat } from "@/types";

export async function GET() {
  const db = await readStore();
  return NextResponse.json({ tables: db.tables });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<TableSeat>;
    if (!body.code || !body.name || !body.zone) {
      return NextResponse.json(
        { error: "Kode, nama, dan zona meja wajib diisi." },
        { status: 400 }
      );
    }

    const db = await readStore();
    const table: TableSeat = {
      id: body.code.toLowerCase().replace(/[^a-z0-9-]/g, "-"),
      code: body.code.toUpperCase().trim(),
      name: body.name.trim(),
      zone: body.zone,
      capacity: Math.max(1, Number(body.capacity || 2)),
      status: "available",
    };
    db.tables.push(table);
    await writeStore(db);
    return NextResponse.json({ table }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Gagal menambah meja." }, { status: 400 });
  }
}
