"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Plus, Search, ShoppingBag, Trash2 } from "lucide-react";
import { MENU_CATEGORIES } from "@/constants/kalatemu";
import { formatIDR } from "@/lib/format";
import type { MenuCategory, MenuItem } from "@/types";

type SortMode = "recommended" | "price-asc" | "price-desc";

interface TrayEntry {
  item: MenuItem;
  qty: number;
}

const TRAY_STORAGE_KEY = "kalatemu-menu-tray";

const CHAPTER_DESCRIPTIONS: Record<MenuCategory, string> = {
  "Kopi & Signature":
    "Racikan espresso dan kopi susu andalan dengan rasa bersahabat untuk menemani pagi hingga tengah malam.",
  "Freeze & Non-Kopi":
    "Minuman dingin blended dan racikan susu non-kopi yang nyaman dinikmati di taman outdoor.",
  "Makanan Utama":
    "Hidangan hangat mengenyangkan racikan dapur Kalatemu untuk makan siang, WFC, atau makan malam.",
  "Light Bites":
    "Camilan pendamping kopi yang pas untuk meja santai bersama teman.",
};

export function FullMenuClient() {
  const router = useRouter();
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [category, setCategory] = useState<"Semua" | MenuCategory>("Semua");
  const [query, setQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("recommended");
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [spotlightId, setSpotlightId] = useState<string>("menu-kopi-susu-kala");
  const [tray, setTray] = useState<TrayEntry[]>([]);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  async function loadMenu() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/menu");
      if (!res.ok) throw new Error("Gagal memuat menu.");
      const data = (await res.json()) as { items: MenuItem[] };
      setItems(data.items);
      const firstFeatured = data.items.find((m) => m.featured);
      if (firstFeatured) setSpotlightId(firstFeatured.id);
    } catch {
      setError("Daftar menu gagal dimuat. Silakan coba muat ulang.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadMenu();
  }, []);

  const featuredItems = useMemo(
    () => items.filter((item) => item.featured),
    [items]
  );

  const activeSpotlight = useMemo(
    () =>
      items.find((item) => item.id === spotlightId) ||
      featuredItems[0] ||
      items[0] ||
      null,
    [items, featuredItems, spotlightId]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = items.filter((item) => {
      const catOk = category === "Semua" || item.category === category;
      const availOk = !onlyAvailable || item.available;
      const textOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tastingNote.toLowerCase().includes(q);
      return catOk && availOk && textOk;
    });

    if (sortMode === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortMode === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [items, category, onlyAvailable, query, sortMode]);

  const isEditorialChapterView =
    category === "Semua" && !query.trim() && sortMode === "recommended";

  function addToTray(item: MenuItem) {
    if (!item.available) return;
    setTray((prev) => {
      const existing = prev.find((t) => t.item.id === item.id);
      if (existing) {
        return prev.map((t) =>
          t.item.id === item.id ? { ...t, qty: t.qty + 1 } : t
        );
      }
      return [...prev, { item, qty: 1 }];
    });
    setJustAddedId(item.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === item.id ? null : curr));
    }, 900);
  }

  function updateTrayQty(id: string, delta: number) {
    setTray((prev) =>
      prev
        .map((t) => (t.item.id === id ? { ...t, qty: t.qty + delta } : t))
        .filter((t) => t.qty > 0)
    );
  }

  const trayCount = tray.reduce((sum, entry) => sum + entry.qty, 0);
  const trayTotal = tray.reduce(
    (sum, entry) => sum + entry.item.price * entry.qty,
    0
  );

  function proceedToOrder() {
    try {
      const payload = tray.map((entry) => ({
        menuId: entry.item.id,
        name: entry.item.name,
        price: entry.item.price,
        qty: entry.qty,
      }));
      sessionStorage.setItem(TRAY_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      /* ignore sessionStorage error */
    }
    router.push("/order?from=menu");
  }

  return (
    <main className="mx-auto max-w-6xl px-4 pt-10 pb-28 sm:px-6 sm:pt-14">
      {/* Editorial Menu Header */}
      <section className="grid grid-cols-1 gap-6 border-b border-[#E2D9CC] pb-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#9A4B26]">
            Buku Menu · Pasirbiru, Cibiru · 08.00 - 00.00 WIB
          </p>
          <h1 className="mt-2 font-display text-4xl leading-[1.04] font-medium tracking-tight text-[#231C18] sm:text-5xl lg:text-6xl">
            Racikan bar &amp; dapur untuk menemani{" "}
            <span className="italic font-normal">waktumu.</span>
          </h1>
        </div>
        <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
          <p className="text-sm leading-relaxed text-[#5C524B] lg:text-right">
            Pilih menu favoritmu ke tray cepat di bawah, lalu lanjutkan langsung
            ke pemesanan meja atau scan QR saat berkunjung.
          </p>
          <Link
            href="/table/in-01"
            className="interactive-lift inline-flex min-h-[44px] items-center rounded-sm border border-[#C4B8A8] bg-white px-5 py-2.5 text-sm font-semibold text-[#231C18] hover:border-[#9A4B26] hover:text-[#9A4B26]"
          >
            Buka Mode QR Meja
          </Link>
        </div>
      </section>

      {/* Interactive Signature Spotlight (breaks monotonous card grids) */}
      {!loading && !error && activeSpotlight && (
        <section
          aria-label="Sorotan Signature Kalatemu"
          className="mt-10 rounded-sm border border-[#E2D9CC] bg-[#1C2820] p-6 text-[#FAF7F2] sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-sm border border-[#2F4034] bg-[#243329] p-2">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-sm">
                  <img
                    src={activeSpotlight.image}
                    alt={activeSpotlight.name}
                    width={800}
                    height={600}
                    className="h-full w-full object-cover transition-transform duration-500"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#E6B896]">
                  Sorotan Barista
                </span>
                <span aria-hidden="true" className="text-[#8FA395]">·</span>
                <span className="font-mono text-xs text-[#C3D1C6]">
                  {activeSpotlight.category}
                </span>
              </div>

              <div key={activeSpotlight.id} className="panel-enter mt-3">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h2 className="font-display text-3xl font-medium text-[#FAF7F2] sm:text-4xl">
                    {activeSpotlight.name}
                  </h2>
                  <span className="font-mono text-lg font-semibold text-[#E6B896]">
                    {formatIDR(activeSpotlight.price)}
                  </span>
                </div>

                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#D5E0D8] sm:text-base">
                  {activeSpotlight.description}
                </p>

                <p className="mt-3 font-mono text-xs text-[#E6B896]">
                  Catatan rasa: {activeSpotlight.tastingNote}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    disabled={!activeSpotlight.available}
                    onClick={() => addToTray(activeSpotlight)}
                    className="interactive-lift inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#FAF7F2] px-5 py-2.5 text-sm font-semibold text-[#231C18] hover:bg-white"
                  >
                    {justAddedId === activeSpotlight.id ? (
                      <>
                        <Check className="h-4 w-4 text-[#2F4534]" aria-hidden="true" />
                        Ditambahkan ke Tray
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        Tambah ke Tray
                      </>
                    )}
                  </button>
                  <Link
                    href={`/order?highlight=${activeSpotlight.id}`}
                    className="inline-flex min-h-[44px] items-center rounded-sm border border-[#FAF7F2]/40 px-5 py-2.5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2] hover:text-[#231C18]"
                  >
                    Kustomisasi &amp; Pesan
                  </Link>
                </div>
              </div>

              {/* Signature Switcher Pills */}
              {featuredItems.length > 1 && (
                <div className="mt-7 flex flex-wrap items-center gap-2 border-t border-[#2F4034] pt-5">
                  <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-[#B8C7BC]">
                    Ganti sorotan:
                  </span>
                  {featuredItems.map((feat) => {
                    const isCurrent = feat.id === activeSpotlight.id;
                    return (
                      <button
                        key={feat.id}
                        type="button"
                        onClick={() => setSpotlightId(feat.id)}
                        aria-pressed={isCurrent}
                        className={`min-h-[38px] rounded-sm border px-3 py-1.5 text-xs font-semibold transition-colors ${
                          isCurrent
                            ? "border-[#E6B896] bg-[#E6B896] text-[#1C2820]"
                            : "border-[#34483A] bg-[#243329] text-[#D5E0D8] hover:border-[#E6B896]"
                        }`}
                      >
                        {feat.name}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Interactive Filter, Search & Sort Toolbar */}
      <section
        aria-label="Filter dan pencarian menu"
        className="mt-10 rounded-sm border border-[#E2D9CC] bg-white p-4 sm:p-5"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div
            role="tablist"
            aria-label="Kategori Menu"
            className="flex flex-wrap gap-2"
          >
            {(["Semua", ...MENU_CATEGORIES] as const).map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`min-h-[44px] rounded-sm border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? "border-[#231C18] bg-[#231C18] text-[#FAF7F2]"
                      : "border-[#E2D9CC] bg-[#FAF7F2] text-[#5C524B] hover:border-[#9A4B26] hover:text-[#231C18]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 lg:w-[460px]">
            <div className="sm:col-span-7">
              <label
                htmlFor="full-menu-search"
                className="block text-[11px] font-semibold uppercase tracking-wider text-[#5C524B]"
              >
                Cari menu
              </label>
              <div className="relative mt-1 flex items-center">
                <Search
                  className="pointer-events-none absolute left-3 h-4 w-4 text-[#5C524B]"
                  aria-hidden="true"
                />
                <input
                  id="full-menu-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Kala, Ubee, Nasi..."
                  className="min-h-[44px] w-full rounded-sm border border-[#C4B8A8] bg-[#FAF7F2] py-2 pr-3 pl-9 text-sm text-[#231C18]"
                />
              </div>
            </div>

            <div className="sm:col-span-5">
              <label
                htmlFor="menu-sort"
                className="block text-[11px] font-semibold uppercase tracking-wider text-[#5C524B]"
              >
                Urutkan
              </label>
              <select
                id="menu-sort"
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                className="mt-1 min-h-[44px] w-full rounded-sm border border-[#C4B8A8] bg-[#FAF7F2] px-3 py-2 text-sm text-[#231C18]"
              >
                <option value="recommended">Rekomendasi</option>
                <option value="price-asc">Harga Terendah</option>
                <option value="price-desc">Harga Tertinggi</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0EAE0] pt-3 text-xs text-[#5C524B]">
          <label className="inline-flex min-h-[36px] items-center gap-2 font-medium text-[#231C18]">
            <input
              type="checkbox"
              checked={onlyAvailable}
              onChange={(e) => setOnlyAvailable(e.target.checked)}
              className="h-4 w-4 accent-[#9A4B26]"
            />
            Tampilkan hanya menu yang tersedia
          </label>
          <span aria-live="polite" className="font-mono">
            Menampilkan {filtered.length} dari {items.length} menu
          </span>
        </div>
      </section>

      {/* States: Loading / Error / Empty / Varied Editorial Menu Chapters */}
      {loading ? (
        <div className="mt-10 rounded-sm border border-[#E2D9CC] bg-white p-8 text-sm text-[#5C524B]">
          Memuat buku menu Kalatemu...
        </div>
      ) : error ? (
        <div className="mt-10 rounded-sm border border-[#B42318] bg-[#FEF3F2] p-8">
          <p className="font-semibold text-[#B42318]">{error}</p>
          <button
            type="button"
            onClick={() => void loadMenu()}
            className="mt-4 inline-flex min-h-[44px] items-center rounded-sm border border-[#B42318] px-4 py-2 text-sm font-semibold text-[#B42318]"
          >
            Muat Ulang
          </button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-10 rounded-sm border border-[#E2D9CC] bg-white p-8">
          <h2 className="font-display text-2xl font-medium text-[#231C18]">
            Menu tidak ditemukan
          </h2>
          <p className="mt-1 text-sm text-[#5C524B]">
            Tidak ada menu yang cocok dengan filter atau kata kunci pencarianmu.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("Semua");
              setQuery("");
              setSortMode("recommended");
              setOnlyAvailable(false);
            }}
            className="mt-4 inline-flex min-h-[44px] items-center rounded-sm border border-[#C4B8A8] px-5 py-2 text-sm font-semibold text-[#231C18] hover:bg-[#F0EAE0]"
          >
            Tampilkan Semua Menu
          </button>
        </div>
      ) : isEditorialChapterView ? (
        <div className="mt-12 space-y-14">
          {MENU_CATEGORIES.map((cat, idx) => {
            const catItems = filtered.filter((m) => m.category === cat);
            if (catItems.length === 0) return null;
            const isTintedBand = idx % 2 === 1;

            return (
              <section
                key={cat}
                className={
                  isTintedBand
                    ? "rounded-sm border border-[#E2D9CC] bg-[#F0EAE0] p-6 sm:p-8"
                    : "rounded-sm border border-[#E2D9CC] bg-white p-6 sm:p-8"
                }
              >
                <div className="grid grid-cols-1 gap-6 border-b border-[#D8CFC0] pb-5 md:grid-cols-12 md:items-end">
                  <div className="md:col-span-5">
                    <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#9A4B26]">
                      0{idx + 1} · Kategori
                    </span>
                    <h2 className="mt-1 font-display text-3xl font-medium text-[#231C18]">
                      {cat}
                    </h2>
                  </div>
                  <p className="text-sm leading-relaxed text-[#5C524B] md:col-span-7">
                    {CHAPTER_DESCRIPTIONS[cat]}
                  </p>
                </div>

                <ul className="mt-2 divide-y divide-[#E2D9CC]">
                  {catItems.map((item) => (
                    <li
                      key={item.id}
                      className="group flex flex-col justify-between gap-4 py-5 transition-colors sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline gap-3">
                          <h3 className="font-display text-2xl font-medium text-[#231C18] transition-colors group-hover:text-[#9A4B26]">
                            {item.name}
                          </h3>
                          <span
                            aria-hidden="true"
                            className="hidden flex-1 border-b border-dotted border-[#C4B8A8] sm:block"
                          />
                          <span className="font-mono text-sm font-semibold text-[#9A4B26]">
                            {formatIDR(item.price)}
                          </span>
                        </div>
                        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#5C524B]">
                          {item.description}
                        </p>
                        <div className="mt-1.5 flex flex-wrap items-center gap-3 font-mono text-[11px] text-[#3D5242]">
                          <span>{item.tastingNote}</span>
                          {!item.available && (
                            <span className="rounded-sm bg-[#E2D9CC] px-2 py-0.5 text-[#5C524B]">
                              Habis sementara
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          disabled={!item.available}
                          onClick={() => addToTray(item)}
                          className="interactive-lift inline-flex min-h-[44px] items-center gap-1.5 rounded-sm bg-[#231C18] px-4 py-2 text-xs font-semibold text-[#FAF7F2] hover:bg-[#9A4B26] disabled:bg-[#E2D9CC] disabled:text-[#5C524B]"
                        >
                          {justAddedId === item.id ? (
                            <>
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              Masuk Tray
                            </>
                          ) : (
                            <>
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              Tambah
                            </>
                          )}
                        </button>
                        <Link
                          href={`/order?highlight=${item.id}`}
                          className="inline-flex min-h-[44px] items-center rounded-sm border border-[#C4B8A8] bg-white px-3.5 py-2 text-xs font-semibold text-[#231C18] transition-colors hover:border-[#9A4B26] hover:text-[#9A4B26]"
                        >
                          Kustom
                        </Link>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      ) : (
        <section className="panel-enter mt-8 rounded-sm border border-[#E2D9CC] bg-white p-6 sm:p-8">
          <ul className="divide-y divide-[#E2D9CC]">
            {filtered.map((item) => (
              <li
                key={item.id}
                className="group flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 flex-1">
                  <span className="font-mono text-[11px] font-semibold text-[#3D5242]">
                    {item.category}
                  </span>
                  <div className="mt-0.5 flex items-baseline gap-3">
                    <h2 className="font-display text-2xl font-medium text-[#231C18] group-hover:text-[#9A4B26]">
                      {item.name}
                    </h2>
                    <span
                      aria-hidden="true"
                      className="hidden flex-1 border-b border-dotted border-[#C4B8A8] sm:block"
                    />
                    <span className="font-mono text-sm font-semibold text-[#9A4B26]">
                      {formatIDR(item.price)}
                    </span>
                  </div>
                  <p className="mt-1 max-w-2xl text-sm text-[#5C524B]">
                    {item.description}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    disabled={!item.available}
                    onClick={() => addToTray(item)}
                    className="interactive-lift inline-flex min-h-[44px] items-center gap-1.5 rounded-sm bg-[#231C18] px-4 py-2 text-xs font-semibold text-[#FAF7F2] hover:bg-[#9A4B26]"
                  >
                    {justAddedId === item.id ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Masuk Tray
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        Tambah
                      </>
                    )}
                  </button>
                  <Link
                    href={`/order?highlight=${item.id}`}
                    className="inline-flex min-h-[44px] items-center rounded-sm border border-[#C4B8A8] px-3.5 py-2 text-xs font-semibold text-[#231C18] hover:border-[#9A4B26]"
                  >
                    Kustom
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Floating Quick-Order Tray Bar (Real interactive handoff to /order) */}
      {tray.length > 0 && (
        <aside
          aria-label="Tray pesanan cepat"
          className="panel-enter fixed inset-x-0 bottom-4 z-40 mx-auto max-w-4xl px-4"
        >
          <div className="flex max-h-[38vh] flex-col justify-between gap-4 overflow-y-auto rounded-sm border border-[#3D322B] bg-[#231C18] px-4 py-3.5 text-[#FAF7F2] shadow-xl sm:flex-row sm:items-center sm:px-5 sm:py-4">
            <div className="flex items-center gap-3">
              <ShoppingBag className="h-5 w-5 shrink-0 text-[#E6B896]" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-sm font-semibold">
                  {trayCount} item di tray ·{" "}
                  <span className="font-mono text-[#E6B896]">
                    {formatIDR(trayTotal)}
                  </span>
                </p>
                <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#CFC4B8]">
                  {tray.map((entry) => (
                    <span key={entry.item.id} className="inline-flex items-center gap-1.5">
                      <span>
                        {entry.qty}x {entry.item.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateTrayQty(entry.item.id, -1)}
                        aria-label={`Kurangi ${entry.item.name}`}
                        className="inline-flex h-5 w-5 items-center justify-center rounded-sm bg-[#3D322B] text-[#FAF7F2] hover:bg-[#9A4B26]"
                      >
                        <Trash2 className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={proceedToOrder}
              className="interactive-lift inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-sm bg-[#FAF7F2] px-5 py-2.5 text-sm font-semibold text-[#231C18] hover:bg-white"
            >
              Lanjut ke Pemesanan Meja
            </button>
          </div>
        </aside>
      )}
    </main>
  );
}
