import { Suspense } from "react";
import { SubpageHeader } from "@/components/layout/SubpageHeader";
import { TableOrderClient } from "@/components/order/TableOrderClient";

export const metadata = {
  title: "Pesan Meja | Kalatemu Coffee & Villa",
};

export default function OrderPage() {
  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#1C1613]">
      <SubpageHeader active="order" />
      <Suspense fallback={<div className="p-8 text-sm text-[#574B43]">Memuat halaman pemesanan...</div>}>
        <TableOrderClient />
      </Suspense>
    </div>
  );
}
