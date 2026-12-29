import { SubpageHeader } from "@/components/layout/SubpageHeader";
import { FullMenuClient } from "@/components/menu/FullMenuClient";

export const metadata = {
  title: "Buku Menu | Kalatemu Coffee & Villa",
};

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#1C1613]">
      <SubpageHeader active="menu" />
      <FullMenuClient />
    </div>
  );
}
