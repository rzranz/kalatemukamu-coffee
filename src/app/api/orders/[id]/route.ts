import { NextResponse } from "next/server";
import { readStore, writeStore } from "@/lib/store";
import type { OrderRecord } from "@/types";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const body = (await request.json()) as Partial<OrderRecord>;
  const db = await readStore();
  const idx = db.orders.findIndex((o) => o.id === id);

  if (idx === -1) {
    return NextResponse.json({ error: "Pesanan tidak ditemukan." }, { status: 404 });
  }

  const nextOrder: OrderRecord = {
    ...db.orders[idx],
    ...body,
    id: db.orders[idx].id,
  };

  if (body.paymentMethod && body.paymentMethod !== "unpaid" && !nextOrder.paidAt) {
    nextOrder.paidAt = new Date().toISOString();
  }

  db.orders[idx] = nextOrder;
  await writeStore(db);
  return NextResponse.json({ order: nextOrder });
}
