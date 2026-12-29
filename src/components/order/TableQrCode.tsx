"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";

interface TableQrCodeProps {
  tableId: string;
  tableCode: string;
}

export function TableQrCode({ tableId, tableCode }: TableQrCodeProps) {
  const [dataUrl, setDataUrl] = useState<string>("");

  useEffect(() => {
    const origin =
      typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
    const targetUrl = `${origin}/table/${tableId}`;
    QRCode.toDataURL(targetUrl, {
      width: 180,
      margin: 1,
      color: { dark: "#1A261E", light: "#FFFFFF" },
    })
      .then(setDataUrl)
      .catch(() => setDataUrl(""));
  }, [tableId]);

  if (!dataUrl) {
    return (
      <div className="flex h-36 w-36 items-center justify-center rounded-md border border-[#D8CFC0] bg-[#F7F3EC] font-mono text-xs text-[#574B43]">
        Membuat QR...
      </div>
    );
  }

  return (
    <img
      src={dataUrl}
      alt={`QR pemesanan untuk meja ${tableCode}`}
      width={144}
      height={144}
      className="h-36 w-36 rounded-md border border-[#D8CFC0] bg-white p-1"
    />
  );
}
