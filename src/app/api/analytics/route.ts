import { NextResponse } from "next/server";
import { readStore } from "@/lib/store";

export async function GET() {
  const db = await readStore();
  const validOrders = db.orders.filter((o) => o.status !== "cancelled");
  const paidOrders = validOrders.filter((o) => o.paymentMethod !== "unpaid");
  const totalRevenue = paidOrders.reduce((sum, o) => sum + o.total, 0);
  const activeOrders = validOrders.filter(
    (o) => o.status === "pending" || o.status === "preparing" || o.status === "ready"
  ).length;

  const itemCounts = new Map<string, { name: string; qty: number; revenue: number }>();
  validOrders.forEach((order) => {
    order.items.forEach((item) => {
      const prev = itemCounts.get(item.menuId) || {
        name: item.name,
        qty: 0,
        revenue: 0,
      };
      prev.qty += item.qty;
      prev.revenue += item.price * item.qty;
      itemCounts.set(item.menuId, prev);
    });
  });

  const topItems = Array.from(itemCounts.values())
    .sort((a, b) => b.qty - a.qty)
    .slice(0, 5);

  return NextResponse.json({
    totalRevenue,
    totalOrders: validOrders.length,
    paidOrders: paidOrders.length,
    activeOrders,
    pendingEvents: db.events.filter((e) => e.status === "pending").length,
    availableTables: db.tables.filter((t) => t.status === "available").length,
    totalTables: db.tables.length,
    topItems,
  });
}
