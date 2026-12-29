"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { formatIDR } from "@/lib/format";
import type { MenuItem, OrderItemModifiers } from "@/types";

interface ItemCustomizeModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onConfirm: (item: MenuItem, qty: number, modifiers: OrderItemModifiers, unitPrice: number) => void;
}

const EXTRA_SHOT_PRICE = 6000;

export function ItemCustomizeModal({
  item,
  onClose,
  onConfirm,
}: ItemCustomizeModalProps) {
  const [temp, setTemp] = useState<"Iced" | "Hot">("Iced");
  const [sweetness, setSweetness] = useState<"Normal" | "Less Sugar">("Normal");
  const [extraShot, setExtraShot] = useState(false);
  const [note, setNote] = useState("");
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (!item) return;
    setTemp("Iced");
    setSweetness("Normal");
    setExtraShot(false);
    setNote("");
    setQty(1);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, onClose]);

  if (!item) return null;

  const unitPrice = item.price + (extraShot ? EXTRA_SHOT_PRICE : 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#14100E]/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customize-modal-title"
    >
      <div className="w-full max-w-md rounded-lg border border-[#D8CFC0] bg-[#F7F3EC] p-6 text-[#1C1613] shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-[#D8CFC0] pb-4">
          <div>
            <p className="font-mono text-xs text-[#8A3F1A]">{item.category}</p>
            <h2 id="customize-modal-title" className="mt-1 font-display text-3xl font-semibold">
              {item.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela kustomisasi"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#D8CFC0] bg-white text-[#1C1613] hover:bg-[#EFE9DE]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          {item.customizable && (
            <>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#574B43]">
                  Penyajian
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {(["Iced", "Hot"] as const).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setTemp(opt)}
                      aria-pressed={temp === opt}
                      className={`min-h-[44px] rounded-md border text-sm font-semibold ${
                        temp === opt
                          ? "border-[#1A261E] bg-[#1A261E] text-[#F4EFE6]"
                          : "border-[#D8CFC0] bg-white text-[#1C1613]"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#574B43]">
                  Tingkat Manis
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {(["Normal", "Less Sugar"] as const).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSweetness(opt)}
                      aria-pressed={sweetness === opt}
                      className={`min-h-[44px] rounded-md border text-sm font-semibold ${
                        sweetness === opt
                          ? "border-[#1A261E] bg-[#1A261E] text-[#F4EFE6]"
                          : "border-[#D8CFC0] bg-white text-[#1C1613]"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex min-h-[44px] items-center justify-between rounded-md border border-[#D8CFC0] bg-white px-4 py-2.5 text-sm font-medium">
                <span>Tambah Extra Shot Espresso (+{formatIDR(EXTRA_SHOT_PRICE)})</span>
                <input
                  type="checkbox"
                  checked={extraShot}
                  onChange={(e) => setExtraShot(e.target.checked)}
                  className="h-4 w-4 accent-[#8A3F1A]"
                />
              </label>
            </>
          )}

          <div>
            <label htmlFor="item-note" className="block text-xs font-semibold uppercase tracking-wider text-[#574B43]">
              Catatan Barista / Dapur (Opsional)
            </label>
            <input
              id="item-note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Contoh: es sedikit, pisah saus"
              className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#B8AC99] bg-white px-3.5 py-2 text-sm"
            />
          </div>

          <div className="flex items-center justify-between border-t border-[#D8CFC0] pt-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Kurangi jumlah"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#B8AC99] bg-white font-mono text-lg font-semibold"
              >
                -
              </button>
              <span className="w-8 text-center font-mono text-base font-bold">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(20, q + 1))}
                aria-label="Tambah jumlah"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#B8AC99] bg-white font-mono text-lg font-semibold"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                onConfirm(
                  item,
                  qty,
                  {
                    ...(item.customizable ? { temp, sweetness, extraShot } : {}),
                    ...(note.trim() ? { note: note.trim() } : {}),
                  },
                  unitPrice
                )
              }
              className="inline-flex min-h-[44px] items-center rounded-md bg-[#8A3F1A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6E3012]"
            >
              Tambah · {formatIDR(unitPrice * qty)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
