"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, ShoppingBag, Trash2 } from "lucide-react";
import { MENU_CATEGORIES } from "@/constants/kalatemu";
import { formatIDR, formatTimeWIB } from "@/lib/format";
import { ItemCustomizeModal } from "@/components/order/ItemCustomizeModal";
import type {
  MenuCategory,
  MenuItem,
  OrderItem,
  OrderItemModifiers,
  OrderRecord,
  TableSeat,
} from "@/types";

interface TableOrderClientProps {
  initialTableId?: string;
}

interface CartLine extends OrderItem {
  key: string;
}

const STORAGE_KEY = "kalatemu-tracked-orders";

function buildCartKey(menuId: string, modifiers?: OrderItemModifiers): string {
  return `${menuId}|${modifiers?.temp || ""}|${modifiers?.sweetness || ""}|${
    modifiers?.extraShot ? "shot" : ""
  }|${modifiers?.note || ""}`;
}

function summarizeModifiers(m?: OrderItemModifiers): string {
  if (!m) return "";
  const parts: string[] = [];
  if (m.temp) parts.push(m.temp);
  if (m.sweetness) parts.push(m.sweetness);
  if (m.extraShot) parts.push("Extra Shot");
  if (m.note) parts.push(`Catatan: ${m.note}`);
  return parts.join(" · ");
}

const STATUS_LABELS: Record<OrderRecord["status"], string> = {
  pending: "Menunggu Konfirmasi Bar",
  preparing: "Sedang Diracik",
  ready: "Siap Diantar ke Meja",
  completed: "Selesai",
  cancelled: "Dibatalkan",
};

export function TableOrderClient({ initialTableId }: TableOrderClientProps) {
  const searchParams = useSearchParams();
  const highlightId = searchParams.get("highlight");

  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [tables, setTables] = useState<TableSeat[]>([]);
  const [selectedTableId, setSelectedTableId] = useState<string>(initialTableId || "in-01");
  const [customerName, setCustomerName] = useState("");
  const [category, setCategory] = useState<"Semua" | MenuCategory>("Semua");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<CartLine[]>([]);
  const [activeModalItem, setActiveModalItem] = useState<MenuItem | null>(null);
  const [trackedOrders, setTrackedOrders] = useState<OrderRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "error" | "success"; text: string } | null>(
    null
  );

  const loadTrackedOrders = useCallback(async () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const ids: string[] = raw ? (JSON.parse(raw) as string[]) : [];
      if (ids.length === 0) return;
      const res = await fetch(`/api/orders?ids=${encodeURIComponent(ids.join(","))}`);
      if (!res.ok) return;
      const data = (await res.json()) as { orders: OrderRecord[] };
      setTrackedOrders(data.orders);
    } catch {
      /* ignore localStorage/network errors */
    }
  }, []);

  useEffect(() => {
    async function init() {
      setLoading(true);
      try {
        const [menuRes, tablesRes] = await Promise.all([
          fetch("/api/menu"),
          fetch("/api/tables"),
        ]);
        const menuData = (await menuRes.json()) as { items: MenuItem[] };
        const tablesData = (await tablesRes.json()) as { tables: TableSeat[] };
        setMenu(menuData.items);
        setTables(tablesData.tables);
        if (initialTableId) {
          setSelectedTableId(initialTableId);
        } else if (tablesData.tables.length > 0) {
          setSelectedTableId(tablesData.tables[0].id);
        }
        if (highlightId) {
          const found = menuData.items.find((m) => m.id === highlightId && m.available);
          if (found) setActiveModalItem(found);
        }
        try {
          const trayRaw = sessionStorage.getItem("kalatemu-menu-tray");
          if (trayRaw) {
            const prefilled = JSON.parse(trayRaw) as OrderItem[];
            if (Array.isArray(prefilled) && prefilled.length > 0) {
              setCart(
                prefilled.map((item) => ({
                  ...item,
                  key: buildCartKey(item.menuId, item.modifiers),
                }))
              );
            }
            sessionStorage.removeItem("kalatemu-menu-tray");
          }
        } catch {
          /* ignore sessionStorage errors */
        }
      } catch {
        setFeedback({ type: "error", text: "Gagal memuat data menu atau meja." });
      } finally {
        setLoading(false);
      }
    }
    void init();
    void loadTrackedOrders();
  }, [highlightId, initialTableId, loadTrackedOrders]);

  const handleAddToCart = (
    item: MenuItem,
    qty: number,
    modifiers: OrderItemModifiers,
    unitPrice: number
  ) => {
    const key = buildCartKey(item.id, modifiers);
    setCart((prev) => {
      const existing = prev.find((line) => line.key === key);
      if (existing) {
        return prev.map((line) =>
          line.key === key ? { ...line, qty: line.qty + qty } : line
        );
      }
      return [
        ...prev,
        {
          key,
          menuId: item.id,
          name: item.name,
          price: unitPrice,
          qty,
          modifiers,
        },
      ];
    });
    setActiveModalItem(null);
    setFeedback(null);
  };

  const updateCartQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((line) => (line.key === key ? { ...line, qty: line.qty + delta } : line))
        .filter((line) => line.qty > 0)
    );
  };

  const subtotal = cart.reduce((sum, line) => sum + line.price * line.qty, 0);
  const tax = Math.round(subtotal * 0.1);
  const total = subtotal + tax;

  const handlePlaceOrder = async () => {
    if (cart.length === 0) {
      setFeedback({ type: "error", text: "Pilih minimal satu menu sebelum memesan." });
      return;
    }
    if (!customerName.trim()) {
      setFeedback({ type: "error", text: "Mohon isi nama pemesan agar mudah dipanggil." });
      return;
    }

    setSubmitting(true);
    setFeedback(null);
    try {
      const selectedTable = tables.find((t) => t.id === selectedTableId);
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tableId: selectedTableId,
          tableName: selectedTable?.name || `Meja ${selectedTableId.toUpperCase()}`,
          customerName: customerName.trim(),
          items: cart.map(({ menuId, name, price, qty, modifiers }) => ({
            menuId,
            name,
            price,
            qty,
            modifiers,
          })),
        }),
      });
      if (!res.ok) throw new Error("Gagal mengirim pesanan.");
      const data = (await res.json()) as { order: OrderRecord };

      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const ids: string[] = raw ? (JSON.parse(raw) as string[]) : [];
        const nextIds = [data.order.id, ...ids.filter((id) => id !== data.order.id)].slice(0, 6);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(nextIds));
      } catch {
        /* ignore storage error */
      }

      setCart([]);
      setTrackedOrders((prev) => [data.order, ...prev]);
      setFeedback({
        type: "success",
        text: `Pesanan ${data.order.orderNumber} berhasil dikirim ke bar Kalatemu.`,
      });
    } catch {
      setFeedback({
        type: "error",
        text: "Pesanan gagal dikirim. Periksa koneksi lalu coba lagi.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const filteredMenu = menu.filter((item) => {
    const catOk = category === "Semua" || item.category === category;
    const q = search.trim().toLowerCase();
    const textOk =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q);
    return catOk && textOk;
  });

  const activeTable = tables.find((t) => t.id === selectedTableId);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="flex flex-col justify-between gap-4 border-b border-[#D8CFC0] pb-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#8A3F1A]">
            {initialTableId
              ? `Mode QR Meja · ${activeTable?.code || initialTableId.toUpperCase()}`
              : "Self-Order · Kalatemu Coffee & Villa"}
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#1C1613] sm:text-5xl">
            Pesan Langsung dari Mejamu.
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div>
            <label htmlFor="select-table" className="block text-xs font-semibold text-[#574B43]">
              Meja Aktif
            </label>
            <select
              id="select-table"
              value={selectedTableId}
              onChange={(e) => setSelectedTableId(e.target.value)}
              disabled={Boolean(initialTableId)}
              className="mt-1 min-h-[44px] rounded-md border border-[#B8AC99] bg-white px-3.5 py-2 text-sm font-medium text-[#1C1613]"
            >
              {tables.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.code} - {t.name} ({t.zone})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Live Order Tracker */}
      {trackedOrders.length > 0 && (
        <section
          aria-label="Status pesanan aktif"
          className="mt-6 rounded-lg border border-[#334639] bg-[#1A261E] p-5 text-[#F4EFE6]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-semibold text-[#F4EFE6]">
              Pantau Pesananmu
            </h2>
            <button
              type="button"
              onClick={() => void loadTrackedOrders()}
              className="min-h-[40px] rounded-md border border-[#334639] bg-[#233328] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#E08E5A] hover:border-[#E08E5A]"
            >
              Segarkan Status
            </button>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
            {trackedOrders.slice(0, 4).map((ord) => (
              <div
                key={ord.id}
                className="rounded-md border border-[#334639] bg-[#233328] p-4 text-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono font-bold text-[#E08E5A]">
                    {ord.orderNumber} · {ord.tableName}
                  </span>
                  <span className="rounded-sm bg-[#1A261E] px-2.5 py-1 font-mono text-xs text-[#F4EFE6]">
                    {STATUS_LABELS[ord.status]}
                  </span>
                </div>
                <p className="mt-2 text-xs text-[#C3D1C6]">
                  {ord.items.map((i) => `${i.qty}x ${i.name}`).join(", ")}
                </p>
                <div className="mt-2 flex items-center justify-between font-mono text-xs text-[#C3D1C6]">
                  <span>{formatTimeWIB(ord.createdAt)}</span>
                  <span className="font-bold text-[#F4EFE6]">{formatIDR(ord.total)}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Menu Selection */}
        <div className="lg:col-span-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div role="tablist" aria-label="Filter kategori" className="flex flex-wrap gap-2">
              {(["Semua", ...MENU_CATEGORIES] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={category === cat}
                  onClick={() => setCategory(cat)}
                  className={`min-h-[44px] rounded-md border px-3.5 py-2 text-xs font-semibold sm:text-sm ${
                    category === cat
                      ? "border-[#1A261E] bg-[#1A261E] text-[#F4EFE6]"
                      : "border-[#D8CFC0] bg-white text-[#574B43]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="order-search" className="sr-only">
              Cari menu
            </label>
            <div className="relative flex items-center">
              <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[#574B43]" aria-hidden="true" />
              <input
                id="order-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari menu untuk dipesan..."
                className="min-h-[44px] w-full rounded-md border border-[#B8AC99] bg-white py-2 pr-4 pl-10 text-sm"
              />
            </div>
          </div>

          {loading ? (
            <div className="mt-6 rounded-lg border border-[#D8CFC0] bg-white p-6 text-sm text-[#574B43]">
              Memuat menu Kalatemu...
            </div>
          ) : filteredMenu.length === 0 ? (
            <div className="mt-6 rounded-lg border border-[#D8CFC0] bg-white p-6">
              <p className="text-sm text-[#574B43]">Menu tidak ditemukan.</p>
              <button
                type="button"
                onClick={() => {
                  setCategory("Semua");
                  setSearch("");
                }}
                className="mt-3 min-h-[44px] rounded-md border border-[#B8AC99] px-4 py-2 text-sm font-semibold"
              >
                Reset Pencarian
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {filteredMenu.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-lg border border-[#D8CFC0] bg-white p-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-mono text-[11px] font-semibold text-[#2F4534]">
                          {item.category}
                        </span>
                        <h3 className="mt-0.5 font-display text-2xl font-semibold text-[#1C1613]">
                          {item.name}
                        </h3>
                      </div>
                      <span className="font-mono text-sm font-bold text-[#8A3F1A]">
                        {formatIDR(item.price)}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#574B43]">
                      {item.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={!item.available}
                    onClick={() => setActiveModalItem(item)}
                    className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-md border border-[#1A261E] bg-[#1A261E] px-4 py-2 text-sm font-semibold text-[#F4EFE6] transition-colors hover:bg-[#8A3F1A] hover:border-[#8A3F1A] disabled:border-[#D8CFC0] disabled:bg-[#EFE9DE] disabled:text-[#574B43]"
                  >
                    {item.available ? "Pilih & Kustomisasi" : "Habis Sementara"}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Cart Summary */}
        <aside className="lg:col-span-4">
          <div className="sticky top-24 rounded-lg border border-[#D8CFC0] border-t-[3px] border-t-[#1A261E] bg-white p-5">
            <div className="flex items-center justify-between border-b border-[#EFE9DE] pb-4">
              <h2 className="inline-flex items-center gap-2 font-display text-2xl font-semibold text-[#1C1613]">
                <ShoppingBag className="h-5 w-5 text-[#8A3F1A]" aria-hidden="true" />
                Keranjang Meja
              </h2>
              <span className="font-mono text-xs font-semibold text-[#574B43]">
                {cart.reduce((sum, l) => sum + l.qty, 0)} item
              </span>
            </div>

            <div className="mt-4">
              <label htmlFor="customer-name" className="block text-xs font-semibold text-[#574B43]">
                Nama Pemesan
              </label>
              <input
                id="customer-name"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Contoh: Raka"
                className="mt-1 min-h-[44px] w-full rounded-md border border-[#B8AC99] bg-[#F7F3EC] px-3.5 py-2 text-sm"
              />
            </div>

            {cart.length === 0 ? (
              <p className="mt-5 rounded-md border border-dashed border-[#D8CFC0] bg-[#F7F3EC] p-4 text-xs text-[#574B43]">
                Keranjang masih kosong. Pilih minuman atau makanan dari daftar di sebelah kiri.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-[#EFE9DE]">
                {cart.map((line) => {
                  const mod = summarizeModifiers(line.modifiers);
                  return (
                    <li key={line.key} className="py-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-semibold text-sm text-[#1C1613]">{line.name}</p>
                          {mod && <p className="text-xs text-[#574B43]">{mod}</p>}
                          <p className="mt-0.5 font-mono text-xs font-semibold text-[#8A3F1A]">
                            {formatIDR(line.price * line.qty)}
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => updateCartQty(line.key, -1)}
                            aria-label={`Kurangi ${line.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#D8CFC0] font-mono text-sm"
                          >
                            {line.qty === 1 ? (
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              "-"
                            )}
                          </button>
                          <span className="w-6 text-center font-mono text-xs font-bold">
                            {line.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(line.key, 1)}
                            aria-label={`Tambah ${line.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#D8CFC0] font-mono text-sm"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}

            <div className="mt-4 space-y-1.5 border-t border-[#D8CFC0] pt-4 text-sm">
              <div className="flex justify-between text-[#574B43]">
                <span>Subtotal</span>
                <span className="font-mono">{formatIDR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#574B43]">
                <span>PB1 (10%)</span>
                <span className="font-mono">{formatIDR(tax)}</span>
              </div>
              <div className="flex justify-between border-t border-[#EFE9DE] pt-2 text-base font-bold text-[#1C1613]">
                <span>Total</span>
                <span className="font-mono text-[#8A3F1A]">{formatIDR(total)}</span>
              </div>
            </div>

            {feedback && (
              <p
                role="status"
                className={`mt-4 rounded-md p-3 text-xs font-medium ${
                  feedback.type === "error"
                    ? "border border-[#B42318] bg-[#FEF3F2] text-[#B42318]"
                    : "border border-[#2F4534] bg-[#E5ECE6] text-[#2F4534]"
                }`}
              >
                {feedback.text}
              </p>
            )}

            <button
              type="button"
              disabled={submitting || cart.length === 0}
              onClick={() => void handlePlaceOrder()}
              className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#8A3F1A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#6E3012]"
            >
              {submitting ? "Mengirim ke Bar..." : "Kirim Pesanan ke Bar"}
            </button>
          </div>
        </aside>
      </div>

      <ItemCustomizeModal
        item={activeModalItem}
        onClose={() => setActiveModalItem(null)}
        onConfirm={handleAddToCart}
      />
    </main>
  );
}
