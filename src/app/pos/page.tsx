import { SubpageHeader } from "@/components/layout/SubpageHeader";
import { PosWorkspace } from "@/components/pos/PosWorkspace";

export const metadata = {
  title: "POS & KDS | Kalatemu Coffee & Villa",
};

export default function PosPage() {
  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#1C1613]">
      <SubpageHeader active="pos" />
      <PosWorkspace />
    </div>
  );
}
