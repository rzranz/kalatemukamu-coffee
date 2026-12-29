import { SubpageHeader } from "@/components/layout/SubpageHeader";
import { AdminWorkspace } from "@/components/admin/AdminWorkspace";

export const metadata = {
  title: "Admin CMS | Kalatemu Coffee & Villa",
};

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#1C1613]">
      <SubpageHeader active="admin" />
      <AdminWorkspace />
    </div>
  );
}
