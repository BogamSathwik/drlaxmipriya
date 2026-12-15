import { useEffect, useState } from "react";
import { CalendarCheck, Menu, Phone, X } from "lucide-react";
import { CLINIC, NAV_LINKS } from "../data/clinic";
import Brand from "./Brand";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "bg-cream/95 shadow-[0_10px_40px_-18px_rgba(73,54,59,0.35)] backdrop-blur-md" : "bg-ivory/85 backdrop-blur-md"
      }`}
    >
      <nav className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <Brand />

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative rounded-full px-3.5 py-2 text-sm font-semibold text-plum/75 transition-colors after:absolute after:inset-x-3.5 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-rose after:transition-transform after:duration-300 hover:text-plum hover:after:scale-x-100 xl:px-4"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="#contact"
            className="hidden min-h-[2.75rem] items-center gap-2 rounded-full bg-plum px-5 py-2.5 text-sm font-bold text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-plum-deep hover:shadow-lift sm:inline-flex"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            Book Appointment
          </a>
          <a
            href="#contact"
            aria-label="Book an appointment"
            className="grid h-11 w-11 place-items-center rounded-full bg-plum text-white shadow-card transition-all hover:bg-plum-deep active:scale-95 sm:hidden"
          >
            <CalendarCheck className="h-5 w-5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-plum transition-colors hover:border-rose lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`overflow-hidden transition-[max-height,opacity] duration-300 lg:hidden ${open ? "max-h-[36rem] opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="border-t border-line bg-cream px-4 pb-6 pt-3 sm:px-6">
          <ul className="divide-y divide-blush/70">
            {NAV_LINKS.map((link, i) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[3.25rem] items-center justify-between py-3.5 font-display text-lg font-bold text-plum transition-colors hover:text-rose"
                  style={{ transitionDelay: `${i * 20}ms` }}
                >
                  {link.label}
                  <span aria-hidden="true" className="text-rose">→</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="flex min-h-[3.25rem] flex-1 items-center justify-center gap-2 rounded-full bg-plum px-5 py-3.5 text-base font-bold text-white shadow-card active:bg-plum-deep"
            >
              <CalendarCheck className="h-5 w-5" aria-hidden="true" />
              Book Appointment
            </a>
            <a
              href={CLINIC.phoneHref}
              onClick={() => setOpen(false)}
              className="flex min-h-[3.25rem] flex-1 items-center justify-center gap-2 rounded-full border-2 border-plum/20 bg-white px-5 py-3.5 text-base font-bold text-plum active:bg-blush/50"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call Clinic
            </a>
          </div>
          <p className="mt-3 text-center text-xs font-medium text-muted">Google lists the clinic as open 24 hours — please call to confirm availability.</p>
        </div>
      </div>
    </header>
  );
}
