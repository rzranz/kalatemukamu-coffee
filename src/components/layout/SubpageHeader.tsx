import Link from "next/link";

interface SubpageHeaderProps {
  active: "menu" | "order" | "events" | "pos" | "admin";
}

const NAV_ITEMS = [
  { key: "menu", label: "Buku Menu", href: "/menu" },
  { key: "order", label: "Pesan Meja", href: "/order" },
  { key: "events", label: "Villa & Event", href: "/events" },
  { key: "pos", label: "POS Kasir", href: "/pos" },
  { key: "admin", label: "Admin CMS", href: "/admin" },
] as const;

export function SubpageHeader({ active }: SubpageHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E2D9CC] bg-[#FAF7F2]/95 backdrop-blur-md">
      <nav
        aria-label="Navigasi Halaman"
        className="mx-auto flex min-h-[68px] max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6"
      >
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-baseline font-display text-2xl font-semibold tracking-tight text-[#231C18] transition-colors hover:text-[#9A4B26] sm:text-3xl"
        >
          kalatemukamu<span className="text-[#9A4B26]">.</span>
        </Link>

        <div className="flex flex-wrap items-center gap-1 sm:gap-2">
          {NAV_ITEMS.map((item) => {
            const isCurrent = item.key === active;
            return (
              <Link
                key={item.key}
                href={item.href}
                aria-current={isCurrent ? "page" : undefined}
                className={`inline-flex min-h-[40px] items-center rounded-sm px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  isCurrent
                    ? "bg-[#231C18] text-[#FAF7F2]"
                    : "text-[#5C524B] hover:bg-[#F0EAE0] hover:text-[#231C18]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
