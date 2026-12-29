"use client";

import { useCallback, useEffect, useState } from "react";
import { MENU_CATEGORIES } from "@/constants/kalatemu";
import { formatIDR } from "@/lib/format";
import type {
  MenuCategory,
  MenuItem,
  StoreInfo,
  VillaEventBooking,
} from "@/types";

type AdminTab = "overview" | "menu" | "events" | "store";

export function AdminWorkspace() {
  const [tab, setTab] = useState<AdminTab>("overview");
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [events, setEvents] = useState<VillaEventBooking[]>([]);
  const [store, setStore] = useState<StoreInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("");

  /* New Menu Form */
  const [newName, setNewName] = useState("");
  const [newCategory, setNewCategory] = useState<MenuCategory>("Kopi & Signature");
  const [newPrice, setNewPrice] = useState(29000);
  const [newDesc, setNewDesc] = useState("");

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [mRes, eRes, sRes] = await Promise.all([
        fetch("/api/menu"),
        fetch("/api/events"),
        fetch("/api/cms"),
      ]);
      const mData = (await mRes.json()) as { items: MenuItem[] };
      const eData = (await eRes.json()) as { events: VillaEventBooking[] };
      const sData = (await sRes.json()) as { store: StoreInfo };
      setMenu(mData.items);
      setEvents(eData.events);
      setStore(sData.store);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  async function handleAddMenu(e: React.FormEvent) {
    e.preventDefault();
    if (!newName.trim()) return;
    const res = await fetch("/api/menu", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newName.trim(),
        category: newCategory,
        price: Number(newPrice),
        description: newDesc.trim() || "Racikan baru Kalatemu Coffee & Villa.",
      }),
    });
    if (res.ok) {
      setNewName("");
      setNewDesc("");
      setNotice("Menu baru berhasil ditambahkan ke katalog.");
      await loadData();
    }
  }

  async function toggleMenuAvailable(item: MenuItem) {
    await fetch(`/api/menu/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ available: !item.available }),
    });
    await loadData();
  }

  async function deleteMenuItem(id: string) {
    await fetch(`/api/menu/${id}`, { method: "DELETE" });
    setNotice("Item menu dihapus.");
    await loadData();
  }

  async function updateEventStatus(id: string, status: VillaEventBooking["status"]) {
    await fetch(`/api/events/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    await loadData();
  }

  async function saveStore(e: React.FormEvent) {
    e.preventDefault();
    if (!store) return;
    const res = await fetch("/api/cms", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(store),
    });
    if (res.ok) {
      setNotice("Profil toko Kalatemu berhasil disimpan.");
      await loadData();
    }
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="border-b border-[#D8CFC0] pb-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#8A3F1A]">
          Admin CMS · Kita Pulang Bahagia Group
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-[#1C1613]">
          Pengelolaan Menu, Villa &amp; Profil Kalatemu.
        </h1>
      </div>

      <div role="tablist" aria-label="Tab Admin CMS" className="mt-6 flex flex-wrap gap-2">
        {(
          [
            { key: "overview", label: "Ringkasan" },
            { key: "menu", label: `Menu CMS (${menu.length})` },
            { key: "events", label: `Villa & Event (${events.length})` },
            { key: "store", label: "Profil Toko" },
          ] as const
        ).map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={tab === t.key}
            onClick={() => {
              setTab(t.key);
              setNotice("");
            }}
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

      {notice && (
        <p
          role="status"
          className="mt-4 rounded-md border border-[#2F4534] bg-[#E5ECE6] px-4 py-2.5 text-xs font-semibold text-[#2F4534]"
        >
          {notice}
        </p>
      )}

      {loading ? (
        <div className="mt-8 rounded-lg border border-[#D8CFC0] bg-white p-8 text-sm text-[#574B43]">
          Memuat data CMS...
        </div>
      ) : tab === "overview" ? (
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-[#D8CFC0] bg-white p-6">
            <p className="font-mono text-xs text-[#574B43]">Menu Aktif</p>
            <p className="mt-2 font-display text-4xl font-semibold text-[#1C1613]">
              {menu.filter((m) => m.available).length} / {menu.length}
            </p>
          </div>
          <div className="rounded-lg border border-[#D8CFC0] bg-white p-6">
            <p className="font-mono text-xs text-[#574B43]">Reservasi Villa &amp; Event</p>
            <p className="mt-2 font-display text-4xl font-semibold text-[#8A3F1A]">
              {events.length}
            </p>
          </div>
          <div className="rounded-lg border border-[#D8CFC0] bg-white p-6">
            <p className="font-mono text-xs text-[#574B43]">Jam Operasional</p>
            <p className="mt-2 font-display text-2xl font-semibold text-[#2F4534]">
              {store?.hours}
            </p>
          </div>
        </div>
      ) : tab === "menu" ? (
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleAddMenu}
            className="rounded-lg border border-[#D8CFC0] bg-white p-5 lg:col-span-4 space-y-4 h-fit"
          >
            <h2 className="font-display text-2xl font-semibold">Tambah Menu Baru</h2>
            <div>
              <label htmlFor="cms-name" className="block text-xs font-semibold text-[#574B43]">
                Nama Menu
              </label>
              <input
                id="cms-name"
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Contoh: Matcha Kalatemu"
                className="mt-1 min-h-[44px] w-full rounded-md border border-[#B8AC99] bg-[#F7F3EC] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="cms-cat" className="block text-xs font-semibold text-[#574B43]">
                Kategori
              </label>
              <select
                id="cms-cat"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as MenuCategory)}
                className="mt-1 min-h-[44px] w-full rounded-md border border-[#B8AC99] bg-[#F7F3EC] px-3 py-2 text-sm"
              >
                {MENU_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="cms-price" className="block text-xs font-semibold text-[#574B43]">
                Harga (IDR)
              </label>
              <input
                id="cms-price"
                type="number"
                min={1000}
                step={1000}
                value={newPrice}
                onChange={(e) => setNewPrice(Number(e.target.value))}
                className="mt-1 min-h-[44px] w-full rounded-md border border-[#B8AC99] bg-[#F7F3EC] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="cms-desc" className="block text-xs font-semibold text-[#574B43]">
                Deskripsi Singkat
              </label>
              <textarea
                id="cms-desc"
                rows={2}
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                className="mt-1 w-full rounded-md border border-[#B8AC99] bg-[#F7F3EC] p-3 text-sm"
              />
            </div>
            <button
              type="submit"
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#8A3F1A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#6E3012]"
            >
              Simpan Menu
            </button>
          </form>

          <div className="space-y-3 lg:col-span-8">
            {menu.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-3 rounded-lg border border-[#D8CFC0] bg-white p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="font-mono text-[11px] text-[#2F4534]">{item.category}</p>
                  <h3 className="font-display text-2xl font-semibold text-[#1C1613]">
                    {item.name}
                  </h3>
                  <p className="font-mono text-xs font-bold text-[#8A3F1A]">
                    {formatIDR(item.price)}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => void toggleMenuAvailable(item)}
                    className={`min-h-[40px] rounded-md border px-3 py-1.5 text-xs font-semibold ${
                      item.available
                        ? "border-[#2F4534] bg-[#E5ECE6] text-[#2F4534]"
                        : "border-[#B8AC99] bg-[#EFE9DE] text-[#574B43]"
                    }`}
                  >
                    {item.available ? "Tersedia" : "Habis"}
                  </button>
                  <button
                    type="button"
                    onClick={() => void deleteMenuItem(item.id)}
                    className="min-h-[40px] rounded-md border border-[#B42318] px-3 py-1.5 text-xs font-semibold text-[#B42318]"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : tab === "events" ? (
        <div className="mt-8 space-y-4">
          {events.length === 0 ? (
            <p className="rounded-lg border border-[#D8CFC0] bg-white p-6 text-sm text-[#574B43]">
              Belum ada pengajuan reservasi Villa atau Event.
            </p>
          ) : (
            events.map((ev) => (
              <div
                key={ev.id}
                className="flex flex-col justify-between gap-4 rounded-lg border border-[#D8CFC0] bg-white p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-[#8A3F1A]">
                    {ev.kind} · {ev.date} ({ev.timeSlot})
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-semibold text-[#1C1613]">
                    {ev.name} ({ev.guests} tamu)
                  </h2>
                  <p className="text-xs text-[#574B43]">
                    Kontak: {ev.phone}
                    {ev.notes ? ` · Catatan: ${ev.notes}` : ""}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-sm bg-[#EFE9DE] px-2.5 py-1 font-mono text-xs font-semibold uppercase text-[#1C1613]">
                    {ev.status}
                  </span>
                  {ev.status !== "confirmed" && (
                    <button
                      type="button"
                      onClick={() => void updateEventStatus(ev.id, "confirmed")}
                      className="min-h-[40px] rounded-md bg-[#2F4534] px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      Konfirmasi
                    </button>
                  )}
                  {ev.status !== "cancelled" && (
                    <button
                      type="button"
                      onClick={() => void updateEventStatus(ev.id, "cancelled")}
                      className="min-h-[40px] rounded-md border border-[#B42318] px-3 py-1.5 text-xs font-semibold text-[#B42318]"
                    >
                      Batalkan
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        store && (
          <form
            onSubmit={saveStore}
            className="mt-8 max-w-2xl space-y-4 rounded-lg border border-[#D8CFC0] bg-white p-6"
          >
            <h2 className="font-display text-2xl font-semibold">Profil Kedai &amp; Villa</h2>
            <div>
              <label htmlFor="st-name" className="block text-xs font-semibold text-[#574B43]">
                Nama Bisnis
              </label>
              <input
                id="st-name"
                type="text"
                value={store.name}
                onChange={(e) => setStore({ ...store, name: e.target.value })}
                className="mt-1 min-h-[44px] w-full rounded-md border border-[#B8AC99] bg-[#F7F3EC] px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="st-hours" className="block text-xs font-semibold text-[#574B43]">
                Jam Operasional
              </label>
              <input
                id="st-hours"
                type="text"
                value={store.hours}
                onChange={(e) => setStore({ ...store, hours: e.target.value })}
                className="mt-1 min-h-[44px] w-full rounded-md border border-[#B8AC99] bg-[#F7F3EC] px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="st-addr" className="block text-xs font-semibold text-[#574B43]">
                Alamat Lengkap
              </label>
              <textarea
                id="st-addr"
                rows={2}
                value={store.address}
                onChange={(e) => setStore({ ...store, address: e.target.value })}
                className="mt-1 w-full rounded-md border border-[#B8AC99] bg-[#F7F3EC] p-3 text-sm"
              />
            </div>
            <button
              type="submit"
              className="inline-flex min-h-[44px] items-center rounded-md bg-[#8A3F1A] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#6E3012]"
            >
              Simpan Perubahan
            </button>
          </form>
        )
      )}
    </main>
  );
}
