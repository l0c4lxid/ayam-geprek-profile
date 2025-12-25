import { ArrowLeft, Home, UtensilsCrossed } from "lucide-react";

import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <main className="flex flex-1 items-center bg-surface">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              404 error
            </p>
            <h1 className="mt-3 text-4xl font-semibold text-ink sm:text-5xl">
              Halaman tidak ditemukan
            </h1>
            <p className="mt-4 text-base text-muted">
              Sepertinya halaman yang kamu cari sudah dipindahkan atau tidak
              tersedia. Yuk kembali ke halaman utama.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/" size="lg">
                <Home className="h-5 w-5" aria-hidden="true" />
                Kembali ke Beranda
              </Button>
              <Button href="/#menu" variant="outline" size="lg">
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                Lihat Menu
              </Button>
            </div>
          </div>
          <div className="relative">
            <div
              className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-secondary/40 blur-2xl"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-primary/30 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative rounded-xl bg-white p-10 text-center shadow-lg">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <UtensilsCrossed className="h-8 w-8" aria-hidden="true" />
              </div>
              <p className="mt-6 text-5xl font-semibold text-ink">404</p>
              <p className="mt-3 text-sm text-muted">
                Menu favoritmu masih menunggu di halaman utama.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
