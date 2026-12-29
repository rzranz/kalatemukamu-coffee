import { SubpageHeader } from "@/components/layout/SubpageHeader";
import { VillaEventBookingClient } from "@/components/events/VillaEventBookingClient";

export const metadata = {
  title: "Reservasi Villa & Event | Kalatemu Coffee & Villa",
};

export default function EventsPage() {
  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#1C1613]">
      <SubpageHeader active="events" />
      <VillaEventBookingClient />
    </div>
  );
}
