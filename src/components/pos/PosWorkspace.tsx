"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { RefreshCw, X } from "lucide-react";
import { TableQrCode } from "@/components/order/TableQrCode";
import { formatIDR, formatTimeWIB } from "@/lib/format";
import type {
  MenuItem,
  OrderItem,
  OrderRecord,
  OrderStatus,
  PaymentMethod,
  TableSeat,
} from "@/types";

type PosTab = "kds" | "cashier" | "tables" | "analytics";

interface AnalyticsData {
  totalRevenue: number;
  totalOrders: number;
  paidOrders: number;
  activeOrders: number;
  pendingEvents: number;
  availableTables: number;
  totalTables: number;
  topItems: Array<{ name: string; qty: number; revenue: number }>;
}

const ORDER_STATUS_LABEL: Record<OrderStatus, string> = {
  pending: "Baru Masuk",
  preparing: "Sedang Diracik",
  ready: "Siap Saji",
  completed: "Selesai",
  cancelled: "Dibatalkan",
};

export function PosWorkspace() {
  const [tab, setTab] = useState<PosTab>("kds");
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [tables, setTables] = useState<TableSeat[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [receiptOrder, setReceiptOrder] = useState<OrderRecord | null>(null);

  /* Quick Cashier state */
  const [cashierName, setCashierName] = useState("Walk-in Bar");
  const [cashierTableId, setCashierTableId] = useState("in-01");
  const [cashierMethod, setCashierMethod] = useState<PaymentMethod>("qris");
  const [cashierCart, setCashierCart] = useState<OrderItem[]>([]);
  const [cashierBusy, setCashierBusy] = useState(false);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [oRes, mRes, tRes, aRes] = await Promise.all([
        fetch("/api/orders"),
        fetch("/api/menu"),
        fetch("/api/tables"),
        fetch("/api/analytics"),
      ]);
      const oData = (await oRes.json()) as { orders: OrderRecord[] };
      const mData = (await mRes.json()) as { items: MenuItem[] };
      const tData = (await tRes.json()) as { tables: TableSeat[] };
      const aData = (await aRes.json()) as AnalyticsData;
      setOrders(oData.orders);
      setMenu(mData.items);
      setTables(tData.tables);
      setAnalytics(aData);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  async function updateOrder(id: string, patch: Partial<OrderRecord>) {
    await fetch(`/api/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    await loadAll();
  }

  async function updateTableStatus(id: string, status: TableSeat["status"]) {
    await fetch(`/api/tables/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    await loadAll();
  }

  function addCashierItem(item: MenuItem) {
    setCashierCart((prev) => {
      const found = prev.find((i) => i.menuId === item.id);
      if (found) {
        return prev.map((i) =>
          i.menuId === item.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { menuId: item.id, name: item.name, price: item.price, qty: 1 }];
    });
  }

  async function submitCashierOrder() {
    if (cashierCart.length === 0) return;
    setCashierBusy(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tableId: cashierTableId,
          customerName: cashierName.trim() || "Walk-in Bar",
          items: cashierCart,
          paymentMethod: cashierMethod,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { order: OrderRecord };
        setCashierCart([]);
        setReceiptOrder(data.order);
        await loadAll();
      }
    } finally {
      setCashierBusy(false);
    }
  }

  const cashierSubtotal = cashierCart.reduce((s, i) => s + i.price * i.qty, 0);
  const cashierTotal = cashierSubtotal + Math.round(cashierSubtotal * 0.1);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="flex flex-col justify-between gap-4 border-b border-[#D8CFC0] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#8A3F1A]">
            Operasional Bar &amp; Kasir · Kalatemu Coffee
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#1C1613]">
            POS, Antrian KDS &amp; QR Meja.
          </h1>
        </div>
        <button
          type="button"
          onClick={() => void loadAll()}
          className="inline-flex min-h-[44px] w-fit items-center gap-2 rounded-md border border-[#B8AC99] bg-white px-4 py-2 text-sm font-semibold text-[#1C1613] hover:bg-[#EFE9DE]"
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          Segarkan Data
        </button>
      </div>

      {/* Tabs */}
      <div role="tablist" aria-label="Workspace POS" className="mt-6 flex flex-wrap gap-2">
        {(
          [
            { key: "kds", label: `Antrian KDS (${orders.filter((o) => o.status !== "completed" && o.status !== "cancelled").length})` },
            { key: "cashier", label: "Kasir Cepat" },
            { key: "tables", label: `Meja & QR (${tables.length})` },
            { key: "analytics", label: "Analitik" },
          ] as const
        ).map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={tab === t.key}
            onClick={() => setTab(t.key)}
            className={`min-h-[44px] rounded-md border px-4 py-2 text-sm font-semibold ${
              tab === t.key
                ? "border-[#1A261E] bg-[#1A261E] text-[#F4EFE6]"
                : "border-[#D8CFC0] bg-white text-[#574B43]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="mt-8 rounded-lg border border-[#D8CFC0] bg-white p-8 text-sm text-[#574B43]">
          Memuat data operasional Kalatemu...
        </div>
      ) : tab === "kds" ? (
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {orders.length === 0 ? (
            <p className="rounded-lg border border-[#D8CFC0] bg-white p-6 text-sm text-[#574B43]">
              Belum ada pesanan masuk.
            </p>
          ) : (
            orders.map((ord) => (
              <article
                key={ord.id}
                className="flex flex-col justify-between rounded-lg border border-[#D8CFC0] bg-white p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 border-b border-[#EFE9DE] pb-3">
                    <div>
                      <p className="font-mono text-sm font-bold text-[#8A3F1A]">
                        {ord.orderNumber} · {ord.tableName}
                      </p>
                      <p className="text-xs text-[#574B43]">
                        {ord.customerName} · {formatTimeWIB(ord.createdAt)}
                      </p>
                    </div>
                    <span className="rounded-sm bg-[#EFE9DE] px-2.5 py-1 font-mono text-xs font-semibold text-[#1C1613]">
                      {ORDER_STATUS_LABEL[ord.status]}
                    </span>
                  </div>

                  <ul className="mt-3 space-y-1.5 text-sm">
                    {ord.items.map((item, i) => (
                      <li key={`${ord.id}-${i}`} className="flex justify-between gap-2">
                        <span>
                          <strong>{item.qty}x</strong> {item.name}
                          {item.modifiers?.temp ? ` (${item.modifiers.temp})` : ""}
                        </span>
                        <span className="font-mono text-xs text-[#574B43]">
                          {formatIDR(item.price * item.qty)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-3 flex items-center justify-between border-t border-[#EFE9DE] pt-3 text-sm font-bold">
                    <span>
                      Pembayaran:{" "}
                      <span className="font-mono uppercase text-[#2F4534]">
                        {ord.paymentMethod}
                      </span>
                    </span>
                    <span className="font-mono text-[#8A3F1A]">{formatIDR(ord.total)}</span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {ord.paymentMethod === "unpaid" && (
                    <button
                      type="button"
                      onClick={() => void updateOrder(ord.id, { paymentMethod: "qris" })}
                      className="min-h-[40px] rounded-md bg-[#2F4534] px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      Tandai Lunas (QRIS)
                    </button>
                  )}
                  {ord.status === "pending" && (
                    <button
                      type="button"
                      onClick={() => void updateOrder(ord.id, { status: "preparing" })}
                      className="min-h-[40px] rounded-md bg-[#8A3F1A] px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      Mulai Racik
                    </button>
                  )}
                  {ord.status === "preparing" && (
                    <button
                      type="button"
                      onClick={() => void updateOrder(ord.id, { status: "ready" })}
                      className="min-h-[40px] rounded-md bg-[#1A261E] px-3 py-1.5 text-xs font-semibold text-[#F4EFE6]"
                    >
                      Siap Saji
                    </button>
                  )}
                  {ord.status === "ready" && (
                    <button
                      type="button"
                      onClick={() => void updateOrder(ord.id, { status: "completed" })}
                      className="min-h-[40px] rounded-md bg-[#2F4534] px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      Selesaikan
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setReceiptOrder(ord)}
                    className="min-h-[40px] rounded-md border border-[#B8AC99] px-3 py-1.5 text-xs font-semibold text-[#1C1613]"
                  >
                    Lihat Struk
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      ) : tab === "cashier" ? (
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
            {menu
              .filter((m) => m.available)
              .map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => addCashierItem(item)}
                  className="flex min-h-[76px] items-center justify-between rounded-lg border border-[#D8CFC0] bg-white p-4 text-left transition-colors hover:border-[#8A3F1A]"
                >
                  <div>
                    <p className="font-semibold text-sm text-[#1C1613]">{item.name}</p>
                    <p className="font-mono text-xs text-[#574B43]">{item.category}</p>
                  </div>
                  <span className="font-mono text-sm font-bold text-[#8A3F1A]">
                    {formatIDR(item.price)}
                  </span>
                </button>
              ))}
          </div>

          <div className="rounded-lg border border-[#D8CFC0] bg-white p-5 lg:col-span-5">
            <h2 className="font-display text-2xl font-semibold text-[#1C1613]">
              Input Transaksi Kasir
            </h2>
            <div className="mt-4 space-y-3">
              <div>
                <label htmlFor="pos-name" className="block text-xs font-semibold text-[#574B43]">
                  Nama Tamu
                </label>
                <input
                  id="pos-name"
                  type="text"
                  value={cashierName}
                  onChange={(e) => setCashierName(e.target.value)}
                  className="mt-1 min-h-[44px] w-full rounded-md border border-[#B8AC99] bg-[#F7F3EC] px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="pos-table" className="block text-xs font-semibold text-[#574B43]">
                    Meja
                  </label>
                  <select
                    id="pos-table"
                    value={cashierTableId}
                    onChange={(e) => setCashierTableId(e.target.value)}
                    className="mt-1 min-h-[44px] w-full rounded-md border border-[#B8AC99] bg-[#F7F3EC] px-3 py-2 text-sm"
                  >
                    {tables.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.code}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="pos-pay" className="block text-xs font-semibold text-[#574B43]">
                    Metode Bayar
                  </label>
                  <select
                    id="pos-pay"
                    value={cashierMethod}
                    onChange={(e) => setCashierMethod(e.target.value as PaymentMethod)}
                    className="mt-1 min-h-[44px] w-full rounded-md border border-[#B8AC99] bg-[#F7F3EC] px-3 py-2 text-sm"
                  >
                    <option value="qris">QRIS</option>
                    <option value="cash">Tunai</option>
                    <option value="transfer">Transfer</option>
                  </select>
                </div>
              </div>
            </div>

            <ul className="mt-4 divide-y divide-[#EFE9DE] text-sm">
              {cashierCart.length === 0 ? (
                <li className="py-3 text-xs text-[#574B43]">
                  Klik menu di kiri untuk menambah ke transaksi.
                </li>
              ) : (
                cashierCart.map((line) => (
                  <li key={line.menuId} className="flex items-center justify-between py-2.5">
                    <span>
                      {line.qty}x {line.name}
                    </span>
                    <span className="font-mono font-semibold">
                      {formatIDR(line.price * line.qty)}
                    </span>
                  </li>
                ))
              )}
            </ul>

            <div className="mt-4 flex items-center justify-between border-t border-[#D8CFC0] pt-4 text-base font-bold">
              <span>Total (+PB1 10%)</span>
              <span className="font-mono text-[#8A3F1A]">{formatIDR(cashierTotal)}</span>
            </div>

            <button
              type="button"
              disabled={cashierBusy || cashierCart.length === 0}
              onClick={() => void submitCashierOrder()}
              className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#8A3F1A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#6E3012]"
            >
              {cashierBusy ? "Memproses..." : "Proses Pembayaran & Cetak Struk"}
            </button>
          </div>
        </div>
      ) : tab === "tables" ? (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tables.map((t) => (
            <div
              key={t.id}
              className="flex flex-col justify-between rounded-lg border border-[#D8CFC0] bg-white p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-xs font-bold text-[#8A3F1A]">{t.code}</span>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1613]">
                    {t.name}
                  </h2>
                  <p className="text-xs text-[#574B43]">
                    {t.zone} · {t.capacity} kursi
                  </p>
                </div>
                <span className="rounded-sm bg-[#EFE9DE] px-2.5 py-1 font-mono text-xs font-semibold capitalize text-[#1C1613]">
                  {t.status}
                </span>
              </div>

              <div className="my-4 flex justify-center">
                <TableQrCode tableId={t.id} tableCode={t.code} />
              </div>

              <div className="flex flex-wrap gap-2">
                <Link
                  href={`/table/${t.id}`}
                  className="inline-flex min-h-[40px] flex-1 items-center justify-center rounded-md bg-[#1A261E] px-3 py-2 text-xs font-semibold text-[#F4EFE6]"
                >
                  Buka Link QR
                </Link>
                <select
                  aria-label={`Ubah status meja ${t.code}`}
                  value={t.status}
                  onChange={(e) =>
                    void updateTableStatus(t.id, e.target.value as TableSeat["status"])
                  }
                  className="min-h-[40px] rounded-md border border-[#B8AC99] bg-[#F7F3EC] px-2.5 text-xs font-semibold"
                >
                  <option value="available">Available</option>
                  <option value="occupied">Occupied</option>
                  <option value="reserved">Reserved</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-8 space-y-6">
          {analytics && (
            <>
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <div className="rounded-lg border border-[#D8CFC0] bg-white p-5">
                  <p className="font-mono text-xs text-[#574B43]">Omzet Terbayar</p>
                  <p className="mt-2 font-display text-3xl font-semibold text-[#8A3F1A]">
                    {formatIDR(analytics.totalRevenue)}
                  </p>
                </div>
                <div className="rounded-lg border border-[#D8CFC0] bg-white p-5">
                  <p className="font-mono text-xs text-[#574B43]">Total Pesanan</p>
                  <p className="mt-2 font-display text-3xl font-semibold text-[#1C1613]">
                    {analytics.totalOrders}
                  </p>
                </div>
                <div className="rounded-lg border border-[#D8CFC0] bg-white p-5">
                  <p className="font-mono text-xs text-[#574B43]">Antrian Aktif</p>
                  <p className="mt-2 font-display text-3xl font-semibold text-[#1C1613]">
                    {analytics.activeOrders}
                  </p>
                </div>
                <div className="rounded-lg border border-[#D8CFC0] bg-white p-5">
                  <p className="font-mono text-xs text-[#574B43]">Meja Tersedia</p>
                  <p className="mt-2 font-display text-3xl font-semibold text-[#2F4534]">
                    {analytics.availableTables}/{analytics.totalTables}
                  </p>
                </div>
              </div>

              <div className="rounded-lg border border-[#D8CFC0] bg-white p-6">
                <h2 className="font-display text-2xl font-semibold text-[#1C1613]">
                  Menu Paling Banyak Dipesan
                </h2>
                <ul className="mt-4 divide-y divide-[#EFE9DE] text-sm">
                  {analytics.topItems.length === 0 ? (
                    <li className="py-3 text-[#574B43]">Belum ada data penjualan.</li>
                  ) : (
                    analytics.topItems.map((it) => (
                      <li key={it.name} className="flex items-center justify-between py-3">
                        <span className="font-semibold text-[#1C1613]">{it.name}</span>
                        <span className="font-mono text-xs text-[#574B43]">
                          {it.qty} porsi · {formatIDR(it.revenue)}
                        </span>
                      </li>
                    ))
                  )}
                </ul>
              </div>
            </>
          )}
        </div>
      )}

      {/* Receipt Modal */}
      {receiptOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14100E]/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="receipt-title"
        >
          <div className="w-full max-w-sm rounded-lg border border-[#D8CFC0] bg-white p-6 text-[#1C1613] shadow-xl">
            <div className="flex items-center justify-between border-b border-dashed border-[#B8AC99] pb-3">
              <div>
                <h2 id="receipt-title" className="font-display text-2xl font-bold">
                  kalatemu.
                </h2>
                <p className="font-mono text-[11px] text-[#574B43]">
                  Pasirbiru, Cibiru · #PulangBahagia
                </p>
              </div>
              <button
                type="button"
                onClick={() => setReceiptOrder(null)}
                aria-label="Tutup struk"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#D8CFC0]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-4 space-y-1 font-mono text-xs text-[#574B43]">
              <p>No: {receiptOrder.orderNumber}</p>
              <p>Meja: {receiptOrder.tableName}</p>
              <p>Tamu: {receiptOrder.customerName}</p>
              <p>Bayar: {receiptOrder.paymentMethod.toUpperCase()}</p>
            </div>
            <ul className="mt-4 space-y-1.5 border-y border-dashed border-[#B8AC99] py-3 text-xs">
              {receiptOrder.items.map((item, idx) => (
                <li key={idx} className="flex justify-between">
                  <span>
                    {item.qty}x {item.name}
                  </span>
                  <span className="font-mono">{formatIDR(item.price * item.qty)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-3 space-y-1 font-mono text-xs">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{formatIDR(receiptOrder.subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>PB1 (10%)</span>
                <span>{formatIDR(receiptOrder.tax)}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-[#1C1613]">
                <span>TOTAL</span>
                <span>{formatIDR(receiptOrder.total)}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#1A261E] px-4 py-2 text-sm font-semibold text-[#F4EFE6]"
            >
              Cetak Struk
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
