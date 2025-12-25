import Image from "next/image";
import {
  BadgeDollarSign,
  Clock,
  Flame,
  Info,
  Leaf,
  MessageCircle,
  MessageSquare,
  Quote,
  Sparkles,
  Star,
  UtensilsCrossed,
} from "lucide-react";

import { Button } from "@/components/Button";
import { FadeIn } from "@/components/FadeIn";
import { Footer } from "@/components/Footer";
import { MenuCard } from "@/components/MenuCard";
import { Navbar } from "@/components/Navbar";
import { WhatsAppFloating } from "@/components/WhatsAppFloating";
import { createWhatsAppLink } from "@/lib/constants";

const menuItems = [
  {
    name: "Ayam Geprek Original",
    spiceLevel: "Level 1-5",
    price: "Rp 18.000",
    image: "/images/menu-original.svg",
    orderMessage: "Halo, saya mau pesan Ayam Geprek Original.",
  },
  {
    name: "Ayam Geprek Keju",
    spiceLevel: "Level 1-5",
    price: "Rp 23.000",
    image: "/images/menu-keju.svg",
    orderMessage: "Halo, saya mau pesan Ayam Geprek Keju.",
  },
  {
    name: "Ayam Geprek Mozzarella",
    spiceLevel: "Level 1-5",
    price: "Rp 25.000",
    image: "/images/menu-mozzarella.svg",
    orderMessage: "Halo, saya mau pesan Ayam Geprek Mozzarella.",
  },
  {
    name: "Ayam Geprek Sambal Matah",
    spiceLevel: "Level 1-3",
    price: "Rp 22.000",
    image: "/images/menu-matah.svg",
    orderMessage: "Halo, saya mau pesan Ayam Geprek Sambal Matah.",
  },
];

const features = [
  {
    title: "Pedas Level",
    description: "Pilih level pedas sesuai selera, dari mild sampai super.",
    icon: Flame,
  },
  {
    title: "Harga Terjangkau",
    description: "Porsi puas dengan harga bersahabat untuk semua.",
    icon: BadgeDollarSign,
  },
  {
    title: "Fresh Setiap Hari",
    description: "Ayam crispy dan sambal selalu dibuat baru.",
    icon: Leaf,
  },
  {
    title: "Cepat Disajikan",
    description: "Pesananmu siap tanpa lama, cocok untuk jam sibuk.",
    icon: Clock,
  },
];

const testimonials = [
  {
    name: "Dinda",
    quote: "Pedasnya nampol, ayamnya tetap juicy. Langganan tiap minggu!",
    rating: 5,
    image: "/images/testimonial-dinda.svg",
  },
  {
    name: "Rafi",
    quote: "Sambalnya fresh banget, cocok buat makan bareng teman kantor.",
    rating: 5,
    image: "/images/testimonial-rafi.svg",
  },
  {
    name: "Maya",
    quote: "Porsinya pas dan cepat banget sampai. Recommended!",
    rating: 4,
    image: "/images/testimonial-maya.svg",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <Navbar />
      <main>
        <section
          id="home"
          className="scroll-mt-24 bg-surface py-16 md:py-24"
        >
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <FadeIn className="lg:pr-6">
              <span className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-1 text-xs font-semibold text-primary shadow-sm">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Ayam geprek favorit warga
              </span>
              <h1 className="mt-4 text-4xl font-semibold leading-tight text-ink sm:text-5xl lg:text-6xl">
                Ayam Geprek Pedas Favoritmu
              </h1>
              <p className="mt-4 text-lg text-muted">
                Sambal pedas segar, ayam crispy hangat, dan pilihan level pedas
                yang bikin nagih. Siap jadi teman makan siangmu.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button href="#menu" variant="outline" size="lg">
                  <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
                  Lihat Menu
                </Button>
                <Button
                  href={createWhatsAppLink(
                    "Halo, saya mau pesan Ayam Geprek."
                  )}
                  size="lg"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Pesan via WhatsApp
                </Button>
              </div>
              <div className="mt-6 flex flex-wrap gap-6 text-sm text-muted">
                <div className="flex items-center gap-2">
                  <Flame className="h-4 w-4 text-primary" aria-hidden="true" />
                  Level pedas fleksibel
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
                  Siap dalam 15 menit
                </div>
              </div>
            </FadeIn>
            <FadeIn className="relative" delay={0.1}>
              <div
                className="absolute -right-8 -top-10 h-40 w-40 rounded-full bg-secondary/40 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-10 -left-6 h-40 w-40 rounded-full bg-primary/30 blur-3xl"
                aria-hidden="true"
              />
              <Image
                src="/images/hero-ayam.svg"
                alt="Ayam geprek dengan sambal pedas"
                width={640}
                height={520}
                priority
                className="relative w-full rounded-xl shadow-lg"
              />
            </FadeIn>
          </div>
        </section>

        <section id="menu" className="scroll-mt-24 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <FadeIn className="flex flex-col gap-3 text-center md:text-left">
              <p className="flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-wide text-primary md:justify-start">
                <UtensilsCrossed className="h-4 w-4" aria-hidden="true" />
                Menu
              </p>
              <h2 className="text-3xl font-semibold text-ink sm:text-4xl">
                Menu Favorit Ayam Geprek
              </h2>
              <p className="text-muted">
                Pilih menu yang paling pas buat seleramu, dari original sampai
                topping creamy.
              </p>
            </FadeIn>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {menuItems.map((item, index) => (
                <FadeIn key={item.name} delay={index * 0.05} className="h-full">
                  <MenuCard {...item} />
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        <section
          id="tentang"
          className="scroll-mt-24 bg-surface py-16 md:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <FadeIn className="max-w-2xl">
              <p className="flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-wide text-primary md:justify-start">
                <Info className="h-4 w-4" aria-hidden="true" />
                Tentang
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-ink sm:text-4xl">
                Pedasnya juara, kualitas selalu terjaga
              </h2>
              <p className="mt-4 text-muted">
                Kami memilih bahan terbaik, ayam crispy fresh, dan sambal yang
                diulek setiap hari. Rasakan pengalaman makan geprek yang modern
                dan tetap autentik.
              </p>
            </FadeIn>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <FadeIn
                    key={feature.title}
                    delay={index * 0.05}
                    className="h-full"
                  >
                    <div className="rounded-xl bg-white p-6 shadow-md">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 text-lg font-semibold text-ink">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-sm text-muted">
                        {feature.description}
                      </p>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <FadeIn className="flex flex-col gap-3 text-center md:text-left">
              <p className="flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-wide text-primary md:justify-start">
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                Testimoni
              </p>
              <h2 className="text-3xl font-semibold text-ink sm:text-4xl">
                Kata Mereka yang Sudah Coba
              </h2>
              <p className="text-muted">
                Banyak pelanggan puas dengan rasa dan pelayanan kami.
              </p>
            </FadeIn>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {testimonials.map((testimonial, index) => (
                <FadeIn key={testimonial.name} delay={index * 0.05}>
                  <div className="flex h-full flex-col rounded-xl bg-white p-6 shadow-md">
                    <div className="flex items-center gap-3">
                      <Image
                        src={testimonial.image}
                        alt={`Foto ${testimonial.name}`}
                        width={48}
                        height={48}
                        className="h-12 w-12 rounded-xl object-cover"
                      />
                      <div>
                        <p className="text-sm font-semibold text-ink">
                          {testimonial.name}
                        </p>
                        <div className="mt-1 flex items-center gap-1 text-secondary">
                          {Array.from({ length: 5 }).map((_, index) => (
                            <Star
                              key={`${testimonial.name}-star-${index}`}
                              className={`h-4 w-4 ${
                                index < testimonial.rating
                                  ? "fill-current"
                                  : "text-slate-200"
                              }`}
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="mt-4 flex gap-2 text-sm text-muted">
                      <Quote
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary/70"
                        aria-hidden="true"
                      />
                      <span>"{testimonial.quote}"</span>
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="flex flex-col items-start justify-between gap-6 rounded-xl bg-primary px-6 py-10 text-white shadow-lg md:flex-row md:items-center md:px-12 md:py-14">
                <div className="max-w-xl">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-3xl font-semibold">
                    Siap pesan ayam geprek hari ini?
                  </h2>
                </div>
                <p className="mt-3 text-white/80">
                  Tinggal klik tombol, pesan langsung via WhatsApp dan kami
                  proses dengan cepat.
                </p>
                </div>
                <Button
                  href={createWhatsAppLink(
                    "Halo, saya mau pesan Ayam Geprek untuk hari ini."
                  )}
                  variant="secondary"
                  size="lg"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Pesan Sekarang
                </Button>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloating />
    </div>
  );
}
