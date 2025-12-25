"use client";

import { useEffect, useState } from "react";
import {
  Home,
  Info,
  Menu as MenuIcon,
  Phone,
  UtensilsCrossed,
  X,
} from "lucide-react";

import { Button } from "@/components/Button";
import { createWhatsAppLink } from "@/lib/constants";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", href: "#home", id: "home", icon: Home },
  { label: "Menu", href: "#menu", id: "menu", icon: UtensilsCrossed },
  { label: "Tentang", href: "#tentang", id: "tentang", icon: Info },
  { label: "Kontak", href: "#kontak", id: "kontak", icon: Phone },
];

export function Navbar() {
  const [activeId, setActiveId] = useState("home");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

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
          className="hidden flex-wrap items-center gap-4 text-sm font-medium text-muted md:flex"
          aria-label="Primary"
        >
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            const Icon = item.icon;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                className={cn(
                  "flex items-center gap-2 transition hover:text-primary",
                  isActive ? "text-primary" : "text-muted"
                )}
                aria-current={isActive ? "page" : undefined}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {item.label}
              </a>
            );
          })}
        </nav>
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-ink transition hover:border-primary hover:text-primary md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <MenuIcon className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
        <Button
          href={createWhatsAppLink("Halo, saya mau pesan Ayam Geprek.")}
          className="hidden w-full sm:w-auto md:inline-flex"
          size="md"
        >
          Pesan Sekarang
        </Button>
      </div>
      <div
        id="mobile-menu"
        className={cn("md:hidden", isOpen ? "block" : "hidden")}
      >
        <div className="mx-auto max-w-7xl px-4 pb-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-md">
            <div className="flex flex-col gap-4 text-sm font-medium text-muted">
              {navItems.map((item) => {
                const isActive = activeId === item.id;
                const Icon = item.icon;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setActiveId(item.id);
                      setIsOpen(false);
                    }}
                    className={cn(
                      "flex items-center gap-3 transition hover:text-primary",
                      isActive ? "text-primary" : "text-muted"
                    )}
                    aria-current={isActive ? "page" : undefined}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {item.label}
                  </a>
                );
              })}
              <Button
                href={createWhatsAppLink("Halo, saya mau pesan Ayam Geprek.")}
                className="w-full"
                size="md"
              >
                Pesan Sekarang
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
