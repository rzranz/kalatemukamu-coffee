import { NextResponse } from "next/server";
import { readStore, writeStore } from "@/lib/store";
import type { OrderItem, OrderRecord, PaymentMethod } from "@/types";

export async function GET(request: Request) {
  const db = await readStore();
  const { searchParams } = new URL(request.url);
  const idsParam = searchParams.get("ids");
  if (idsParam) {
    const idSet = new Set(idsParam.split(",").filter(Boolean));
    return NextResponse.json({
      orders: db.orders.filter((o) => idSet.has(o.id)),
    });
  }
  return NextResponse.json({ orders: db.orders });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      tableId?: string;
      tableName?: string;
      customerName?: string;
      items?: OrderItem[];
      paymentMethod?: PaymentMethod;
    };

    if (!Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json(
        { error: "Keranjang pesanan masih kosong." },
        { status: 400 }
      );
    }

    const db = await readStore();
    const table = db.tables.find((t) => t.id === body.tableId);
    const subtotal = body.items.reduce(
      (sum, item) => sum + item.price * item.qty,
      0
    );
    const tax = Math.round(subtotal * (db.store.taxRate ?? 0.1));
    const total = subtotal + tax;
    const seq = 101 + db.orders.length;

    const paymentMethod: PaymentMethod = body.paymentMethod ?? "unpaid";
    const order: OrderRecord = {
      id: `ord-${Date.now()}`,
      orderNumber: `KT-${seq}`,
      tableId: table ? table.id : body.tableId || "walk-in",
      tableName: table ? table.name : body.tableName || "Pesan di Bar",
      customerName: (body.customerName || "Tamu Kalatemu").trim(),
      items: body.items,
      subtotal,
      tax,
      total,
      status: "pending",
      paymentMethod,
      paidAt: paymentMethod !== "unpaid" ? new Date().toISOString() : undefined,
      createdAt: new Date().toISOString(),
    };

    db.orders.unshift(order);
    if (table) {
      table.status = "occupied";
    }
    await writeStore(db);
    return NextResponse.json({ order }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Gagal membuat pesanan." }, { status: 400 });
  }
}
