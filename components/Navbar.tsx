import { Button } from "@/components/Button";
import { createWhatsAppLink } from "@/lib/constants";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "Tentang", href: "#tentang" },
  { label: "Kontak", href: "#kontak" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="text-lg font-semibold text-ink transition hover:text-primary"
        >
          Ayam Geprek
        </a>
        <nav
          className="flex flex-wrap items-center gap-4 text-sm font-medium text-muted"
          aria-label="Primary"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <Button
          href={createWhatsAppLink("Halo, saya mau pesan Ayam Geprek.")}
          className="w-full sm:w-auto"
          size="md"
        >
          Pesan Sekarang
        </Button>
      </div>
    </header>
  );
}
