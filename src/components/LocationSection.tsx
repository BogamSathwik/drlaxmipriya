import { Clock3, ExternalLink, MapPin, Navigation, Phone } from "lucide-react";
import { CLINIC } from "../data/clinic";
import Reveal from "./Reveal";

export default function LocationSection() {
  return (
    <section id="location" className="bg-cream">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-28">
        <Reveal>
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-rose">
              <span className="h-px w-10 bg-rose" aria-hidden="true" />
              Location &amp; Directions
            </p>
            <h2 className="mt-3 font-display text-[1.9rem] font-bold leading-tight tracking-tight text-plum sm:text-[2.6rem]">
              Visit {CLINIC.name}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Find {CLINIC.name} in Dwarakamai Nagar Colony, Hyderabad — convenient for patients in Vanasthalipuram and
              nearby neighbourhoods.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
          {/* Info card */}
          <Reveal>
            <div className="flex h-full flex-col rounded-[2rem] border border-line bg-white p-5 shadow-card sm:p-9">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-blush text-plum">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold text-plum">{CLINIC.name}</h3>
              <p className="mt-1 text-sm font-semibold text-rose">
                {CLINIC.doctor} · {CLINIC.designation}
              </p>
              <address className="mt-4 space-y-1 text-[0.98rem] leading-relaxed text-muted not-italic">
                {CLINIC.addressLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </address>

              <a href={CLINIC.phoneHref} className="mt-5 inline-flex min-h-[2.75rem] items-center gap-2.5 font-bold text-plum transition-colors hover:text-rose">
                <Phone className="h-5 w-5 shrink-0 text-rose" aria-hidden="true" />
                {CLINIC.phoneDisplay}
              </a>

              <div className="mt-2 flex items-start gap-3 rounded-2xl border border-blush bg-cream p-4">
                <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-rose" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-muted">
                  <span className="font-bold text-plum">Open 24 hours</span> as listed on Google. Please call{" "}
                  <a href={CLINIC.phoneHref} className="font-bold text-plum underline-offset-4 hover:underline">
                    {CLINIC.phoneDisplay}
                  </a>{" "}
                  to confirm availability before visiting.
                </p>
              </div>

              <div className="mt-auto flex flex-col gap-3 pt-7 sm:flex-row sm:flex-wrap">
                <a
                  href={CLINIC.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-full bg-plum px-6 py-3.5 text-sm font-bold text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-plum-deep"
                >
                  <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Get Directions
                </a>
                <a
                  href={CLINIC.phoneHref}
                  className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-full border-2 border-plum/20 bg-white px-6 py-3.5 text-sm font-bold text-plum transition-all hover:-translate-y-0.5 hover:border-rose"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Call Clinic
                </a>
                <a
                  href={CLINIC.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[3.25rem] items-center justify-center gap-1.5 px-2 text-sm font-bold text-plum underline decoration-rose decoration-2 underline-offset-8 transition-colors hover:text-rose"
                >
                  Google Maps
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Map */}
          <Reveal delay={120}>
            <div className="relative h-full min-h-[15rem] overflow-hidden rounded-[2rem] border border-line shadow-card sm:min-h-[22rem]">
              <iframe
                title={`Map showing the location of ${CLINIC.name} in Dwarakamai Nagar Colony, Hyderabad`}
                src={CLINIC.mapEmbed}
                className="absolute inset-0 h-full w-full touch-pan-y border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <a
                href={CLINIC.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-x-3 bottom-3 inline-flex min-h-[2.75rem] items-center justify-center gap-2 rounded-full bg-plum px-5 py-2.5 text-sm font-bold text-white shadow-lift transition-all hover:-translate-y-0.5 hover:bg-plum-deep sm:inset-x-auto sm:bottom-4 sm:left-4 sm:justify-start"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Open in Google Maps
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
