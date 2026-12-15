import { ExternalLink, MapPin, Phone } from "lucide-react";
import { CLINIC, NAV_LINKS } from "../data/clinic";
import Brand from "./Brand";
import Stars from "./Stars";

const SERVICE_LINKS = [
  { label: "General Physician Consultations", href: "#services" },
  { label: "Diabetes Care", href: "#services" },
  { label: "Book an Appointment", href: "#contact" },
] as const;

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-plum-deep text-white">
      <div className="mx-auto max-w-7xl px-4 pb-[8rem] pt-14 sm:px-6 lg:px-8 lg:pb-12 lg:pt-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-12 lg:grid-cols-[1.4fr_0.8fr_0.9fr_1fr]">
          <div>
            <Brand dark />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/70">
              Personalized general healthcare and diabetes care with a patient-first approach at {CLINIC.name},
              Hyderabad.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <Stars className="h-4 w-4" />
              <span className="text-sm font-semibold text-white/85">
                {CLINIC.rating}/5 · {CLINIC.reviewCount} Google reviews
              </span>
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-beige">Explore</h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="inline-flex min-h-[2.75rem] items-center py-1 text-sm font-medium text-white/75 transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-beige">Healthcare Services</h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICE_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="inline-flex min-h-[2.75rem] items-center py-1 text-sm font-medium text-white/75 transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-beige">Visit Us</h3>
            <p className="mt-4 font-display text-base font-bold text-white">
              {CLINIC.doctor}
              <span className="block font-sans text-xs font-semibold text-beige">{CLINIC.designation}</span>
            </p>
            <address className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-white/75 not-italic">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-beige" aria-hidden="true" />
              <span>{CLINIC.addressShort}, India</span>
            </address>
            <a href={CLINIC.phoneHref} className="mt-3 inline-flex min-h-[2.75rem] items-center gap-2.5 py-1 text-sm font-semibold text-white/85 transition-colors hover:text-white">
              <Phone className="h-4 w-4 shrink-0 text-beige" aria-hidden="true" />
              {CLINIC.phoneDisplay}
            </a>
            <a
              href={CLINIC.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-[2.75rem] items-center gap-2 rounded-full border border-white/30 px-4 py-2 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-white/10"
            >
              View on Google Maps
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <p className="mt-4 text-xs leading-relaxed text-white/55">
              Open 24 hours as listed on Google — please call to confirm availability.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/60">
            © {year} {CLINIC.name} · {CLINIC.doctor}. All rights reserved.
          </p>
          <p className="text-xs text-white/50">General Physician in Hyderabad · Diabetologist in Hyderabad · Vanasthalipuram</p>
        </div>
      </div>
    </footer>
  );
}
