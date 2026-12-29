import { Suspense } from "react";
import { SubpageHeader } from "@/components/layout/SubpageHeader";
import { TableOrderClient } from "@/components/order/TableOrderClient";

export default async function TableQrOrderPage(context: {
  params: Promise<{ tableId: string }>;
}) {
  const { tableId } = await context.params;
  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#1C1613]">
      <SubpageHeader active="order" />
      <Suspense fallback={<div className="p-8 text-sm text-[#574B43]">Memuat meja...</div>}>
        <TableOrderClient initialTableId={tableId} />
      </Suspense>
    </div>
  );
}
