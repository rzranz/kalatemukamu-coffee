import { NextResponse } from "next/server";
import { readStore, writeStore } from "@/lib/store";
import type { MenuItem } from "@/types";

export async function GET() {
  const db = await readStore();
  return NextResponse.json({ items: db.menu });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<MenuItem>;
    if (!body.name || !body.category || typeof body.price !== "number") {
      return NextResponse.json(
        { error: "Nama, kategori, dan harga menu wajib diisi." },
        { status: 400 }
      );
    }

    const db = await readStore();
    const newItem: MenuItem = {
      id: `menu-${Date.now()}`,
      name: body.name.trim(),
      category: body.category,
      price: Math.max(0, Math.round(body.price)),
      description: (body.description || "Racikan khas Kalatemu Coffee & Villa.").trim(),
      tastingNote: (body.tastingNote || "Kalatemu Signature").trim(),
      image: body.image || "/images/kalatemu/signature-kopi-kala.jpg",
      available: body.available ?? true,
      featured: body.featured ?? false,
      customizable: body.customizable ?? true,
    };

    db.menu.unshift(newItem);
    await writeStore(db);
    return NextResponse.json({ item: newItem }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Payload tidak valid." }, { status: 400 });
  }
}
