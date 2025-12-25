import { Clock, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer
      id="kontak"
      className="scroll-mt-24 border-t border-slate-200 bg-white"
    >
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <h3 className="text-lg font-semibold text-ink">Ayam Geprek</h3>
          <p className="mt-3 text-sm text-muted">
            Ayam geprek pedas dengan sambal segar, siap temani hari kamu.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-ink">Alamat</h4>
          <div className="mt-3 flex items-start gap-2 text-sm text-muted">
            <MapPin className="mt-0.5 h-4 w-4 text-primary" aria-hidden="true" />
            <span>Jl. Malioboro No. 123, Yogyakarta</span>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-ink">Jam Buka</h4>
          <div className="mt-3 flex items-start gap-2 text-sm text-muted">
            <Clock className="mt-0.5 h-4 w-4 text-primary" aria-hidden="true" />
            <span>Setiap hari 10:00 - 22:00</span>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-ink">Kontak</h4>
          <div className="mt-3 flex items-start gap-2 text-sm text-muted">
            <Phone className="mt-0.5 h-4 w-4 text-primary" aria-hidden="true" />
            <span>WhatsApp: +62 812 3456 7890</span>
          </div>
          <div className="mt-2 flex items-start gap-2 text-sm text-muted">
            <Mail className="mt-0.5 h-4 w-4 text-primary" aria-hidden="true" />
            <span>Email: halo@ayamgeprek.id</span>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-200/70 py-6 text-center text-xs text-muted">
        Copyright {new Date().getFullYear()} Ayam Geprek. All rights reserved.
      </div>
    </footer>
  );
}
