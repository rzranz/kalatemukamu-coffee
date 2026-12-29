"use client";

import { useState } from "react";
import { VILLA_GATHERING_PROGRAMS } from "@/constants/kalatemu";
import type { BookingKind, VillaEventBooking } from "@/types";

const BOOKING_KINDS: BookingKind[] = [
  "Kalatemu Villa",
  "Private Gathering",
  "WFC & Komunitas",
];

export function VillaEventBookingClient() {
  const [kind, setKind] = useState<BookingKind>("Kalatemu Villa");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("Check-in 14.00 WIB");
  const [guests, setGuests] = useState(4);
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [created, setCreated] = useState<VillaEventBooking | null>(null);
  const [submitError, setSubmitError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErr: Record<string, string> = {};
    if (!name.trim()) nextErr.name = "Nama lengkap wajib diisi.";
    if (!phone.trim()) nextErr.phone = "Nomor WhatsApp atau akun IG wajib diisi.";
    if (!date) nextErr.date = "Pilih tanggal kunjungan.";
    if (guests < 1 || guests > 40) nextErr.guests = "Jumlah tamu antara 1 sampai 40 orang.";

    setErrors(nextErr);
    if (Object.keys(nextErr).length > 0) return;

    setSubmitting(true);
    setSubmitError("");
    try {
      const res = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind,
          name: name.trim(),
          phone: phone.trim(),
          date,
          timeSlot,
          guests,
          notes: notes.trim(),
        }),
      });
      if (!res.ok) throw new Error("Gagal menyimpan reservasi.");
      const data = (await res.json()) as { event: VillaEventBooking };
      setCreated(data.event);
      setName("");
      setPhone("");
      setDate("");
      setNotes("");
    } catch {
      setSubmitError("Pengajuan gagal dikirim. Silakan coba beberapa saat lagi.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="border-b border-[#D8CFC0] pb-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#8A3F1A]">
          Kalatemu Villa &amp; Private Event · Pasirbiru, Cibiru
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-[#1C1613] sm:text-5xl">
          Reservasi Staycation Villa atau Acara Komunitas.
        </h1>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          {VILLA_GATHERING_PROGRAMS.map((prog, idx) => (
            <div
              key={prog.id}
              className="rounded-lg border border-[#D8CFC0] bg-white p-5"
            >
              <span className="font-mono text-xs font-semibold text-[#8A3F1A]">
                0{idx + 1} · {prog.tag}
              </span>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#1C1613]">
                {prog.title}
              </h2>
              <p className="mt-1 font-mono text-xs text-[#2F4534]">{prog.schedule}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#574B43]">
                {prog.summary}
              </p>
            </div>
          ))}
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-lg border border-[#D8CFC0] border-t-[3px] border-t-[#1A261E] bg-white p-6 sm:p-8">
            <h2 className="font-display text-3xl font-semibold text-[#1C1613]">
              Formulir Pengajuan Reservasi
            </h2>
            <p className="mt-1 text-sm text-[#574B43]">
              Data reservasi langsung tercatat di sistem Admin CMS Kalatemu untuk dikonfirmasi tim kami.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#574B43]">
                  Pilih Jenis Kebutuhan
                </p>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {BOOKING_KINDS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setKind(opt)}
                      aria-pressed={kind === opt}
                      className={`min-h-[44px] rounded-md border px-3 py-2 text-xs font-semibold sm:text-sm ${
                        kind === opt
                          ? "border-[#1A261E] bg-[#1A261E] text-[#F4EFE6]"
                          : "border-[#D8CFC0] bg-[#F7F3EC] text-[#1C1613]"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="ev-name" className="block text-xs font-semibold text-[#1C1613]">
                    Nama Lengkap
                  </label>
                  <input
                    id="ev-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    placeholder="Contoh: Nadia Putri"
                    className="mt-1 min-h-[44px] w-full rounded-md border border-[#B8AC99] bg-[#F7F3EC] px-3.5 py-2 text-sm"
                  />
                  {errors.name && <p className="mt-1 text-xs text-[#B42318]">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="ev-phone" className="block text-xs font-semibold text-[#1C1613]">
                    WhatsApp / Instagram
                  </label>
                  <input
                    id="ev-phone"
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    placeholder="0812-xxxx-xxxx atau @akun"
                    className="mt-1 min-h-[44px] w-full rounded-md border border-[#B8AC99] bg-[#F7F3EC] px-3.5 py-2 text-sm"
                  />
                  {errors.phone && <p className="mt-1 text-xs text-[#B42318]">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="ev-date" className="block text-xs font-semibold text-[#1C1613]">
                    Tanggal
                  </label>
                  <input
                    id="ev-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    aria-invalid={Boolean(errors.date)}
                    className="mt-1 min-h-[44px] w-full rounded-md border border-[#B8AC99] bg-[#F7F3EC] px-3.5 py-2 text-sm"
                  />
                  {errors.date && <p className="mt-1 text-xs text-[#B42318]">{errors.date}</p>}
                </div>

                <div>
                  <label htmlFor="ev-slot" className="block text-xs font-semibold text-[#1C1613]">
                    Sesi Waktu
                  </label>
                  <select
                    id="ev-slot"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="mt-1 min-h-[44px] w-full rounded-md border border-[#B8AC99] bg-[#F7F3EC] px-3 py-2 text-sm"
                  >
                    <option value="Check-in 14.00 WIB">Check-in Villa 14.00 WIB</option>
                    <option value="Pagi (08.00 - 12.00 WIB)">Pagi (08.00 - 12.00)</option>
                    <option value="Sore (15.00 - 19.00 WIB)">Sore (15.00 - 19.00)</option>
                    <option value="Malam (19.00 - 23.30 WIB)">Malam (19.00 - 23.30)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="ev-guests" className="block text-xs font-semibold text-[#1C1613]">
                    Jumlah Tamu
                  </label>
                  <input
                    id="ev-guests"
                    type="number"
                    min={1}
                    max={40}
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    aria-invalid={Boolean(errors.guests)}
                    className="mt-1 min-h-[44px] w-full rounded-md border border-[#B8AC99] bg-[#F7F3EC] px-3.5 py-2 text-sm"
                  />
                  {errors.guests && <p className="mt-1 text-xs text-[#B42318]">{errors.guests}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="ev-notes" className="block text-xs font-semibold text-[#1C1613]">
                  Catatan Tambahan (Opsional)
                </label>
                <textarea
                  id="ev-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Kebutuhan meja panjang, jumlah malam villa, atau permintaan menu grup..."
                  className="mt-1 w-full rounded-md border border-[#B8AC99] bg-[#F7F3EC] p-3 text-sm"
                />
              </div>

              {submitError && (
                <p className="rounded-md border border-[#B42318] bg-[#FEF3F2] p-3 text-xs font-medium text-[#B42318]">
                  {submitError}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[44px] items-center rounded-md bg-[#8A3F1A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#6E3012]"
              >
                {submitting ? "Menyimpan Pengajuan..." : "Kirim Pengajuan Reservasi"}
              </button>
            </form>

            {created && (
              <div
                role="status"
                className="mt-6 rounded-md border border-[#2F4534] bg-[#E5ECE6] p-4 text-sm text-[#2F4534]"
              >
                <p className="font-semibold">
                  Pengajuan #{created.id.slice(-5)} berhasil dicatat ({created.kind}).
                </p>
                <p className="mt-1 text-xs">
                  Atas nama {created.name} untuk {created.date} ({created.timeSlot}), {created.guests} tamu. Tim Kalatemu akan menghubungi melalui {created.phone}.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
