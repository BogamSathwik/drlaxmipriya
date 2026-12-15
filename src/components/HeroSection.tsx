import { BadgeCheck, CalendarCheck, Clock3, Navigation, Phone } from "lucide-react";
import { CLINIC } from "../data/clinic";
import Stars from "./Stars";
import Reveal from "./Reveal";
import DoctorImage from "./DoctorImage";

export default function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden pt-[4.5rem]">
      {/* ambient background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="dot-grid absolute -left-20 top-28 h-72 w-72 opacity-60 [mask-image:radial-gradient(circle,black,transparent_70%)]" />
        <div className="animate-drift absolute -right-36 -top-24 h-[30rem] w-[30rem] rounded-full bg-blush/70 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-rose/10 blur-3xl" />
        <p className="absolute -right-6 bottom-2 hidden select-none font-display text-[11rem] font-bold italic leading-none text-plum/[0.04] xl:block">
          Care
        </p>
      </div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 pb-14 pt-8 sm:gap-14 sm:px-6 sm:pb-16 sm:pt-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:px-8 lg:pb-24 lg:pt-20">
        {/* Copy */}
        <div>
          <Reveal>
            <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-beige bg-white/80 px-4 py-1.5 text-center text-[0.65rem] font-bold uppercase leading-relaxed tracking-[0.16em] text-plum shadow-sm sm:text-[0.7rem]">
              <span className="h-1.5 w-1.5 rounded-full bg-rose" aria-hidden="true" />
              {CLINIC.name} · Hyderabad
            </p>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="mt-6 font-display text-[clamp(2.6rem,11vw,3.1rem)] font-bold leading-[1.08] tracking-tight text-plum sm:mt-7 sm:text-6xl sm:leading-[1.06] lg:text-[4.4rem]">
              Your Health,
              <span className="block">
                Our <span className="relative whitespace-nowrap font-semibold italic text-rose">Priority.<svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 220 12" fill="none" aria-hidden="true" preserveAspectRatio="none"><path d="M3 9C60 3 160 3 217 8" stroke="#B98D91" strokeWidth="5" strokeLinecap="round" opacity="0.7" /></svg></span>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={170}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Personalized general healthcare and diabetes care with a patient-first approach at {CLINIC.name},{" "}
              Hyderabad.
            </p>
          </Reveal>

          <Reveal delay={230}>
            <div className="mt-7 flex items-center gap-4">
              <span className="h-10 w-px bg-rose/60" aria-hidden="true" />
              <p>
                <span className="block font-display text-xl font-bold text-plum">{CLINIC.doctor}</span>
                <span className="block text-xs font-bold uppercase tracking-[0.14em] text-rose">{CLINIC.designation}</span>
              </p>
            </div>
          </Reveal>

          <Reveal delay={290}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#contact"
                className="inline-flex min-h-[3.25rem] items-center justify-center gap-2.5 rounded-full bg-plum px-7 py-3.5 text-base font-bold text-white shadow-lift transition-all hover:-translate-y-0.5 hover:bg-plum-deep sm:justify-start"
              >
                <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                Book an Appointment
              </a>
              <a
                href={CLINIC.phoneHref}
                className="inline-flex min-h-[3.25rem] items-center justify-center gap-2.5 rounded-full border-2 border-plum/20 bg-white px-7 py-3.5 text-base font-bold text-plum transition-all hover:-translate-y-0.5 hover:border-rose hover:bg-cream sm:justify-start"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                Call Clinic
              </a>
              <a
                href={CLINIC.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[3rem] items-center justify-center gap-2 px-2 text-base font-bold text-plum underline decoration-rose decoration-2 underline-offset-8 transition-colors hover:text-rose sm:justify-start"
              >
                <Navigation className="h-5 w-5 shrink-0" aria-hidden="true" />
                Get Directions
              </a>
            </div>
          </Reveal>

          <Reveal delay={360}>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-line pt-7">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-white font-display text-lg font-bold text-plum shadow-card ring-1 ring-blush">
                  {CLINIC.rating}
                </span>
                <span>
                  <Stars />
                  <span className="mt-0.5 block text-xs font-semibold text-muted">
                    {CLINIC.rating}/5 · {CLINIC.reviewCount} Google reviews
                  </span>
                </span>
              </div>
              <span className="hidden h-10 w-px bg-line sm:block" aria-hidden="true" />
              <p className="flex max-w-xs items-start gap-2 text-sm leading-snug text-muted">
                <Clock3 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-rose" aria-hidden="true" />
                <span>
                  <span className="font-bold text-plum">Open 24 hours</span> on Google — please call to confirm
                  availability.
                </span>
              </p>
            </div>
          </Reveal>
        </div>

        {/* Doctor photograph — editorial arch portrait */}
        <Reveal delay={150} className="relative">
          <div className="relative mx-auto max-w-[30rem]">
            {/* offset arch frame */}
            <div
              className="absolute -right-2 -top-2 h-full w-full rounded-b-[2rem] rounded-t-[999px] border border-rose/50 sm:-right-5 sm:-top-5"
              aria-hidden="true"
            />
            <div className="absolute -bottom-4 -left-3 h-20 w-20 rounded-full bg-blush sm:-bottom-5 sm:-left-4 sm:h-28 sm:w-28" aria-hidden="true" />

            <figure className="relative overflow-hidden rounded-b-[2rem] rounded-t-[999px] bg-blush shadow-lift ring-1 ring-white">
              <DoctorImage eager className="aspect-[2/3] w-full object-cover object-top" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-plum-deep/45 to-transparent" aria-hidden="true" />
              <figcaption className="absolute inset-x-0 bottom-0 px-6 pb-5 pt-10 text-white sm:px-8">
                <span className="flex items-center gap-1.5 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-blush">
                  <BadgeCheck className="h-4 w-4 text-rose" aria-hidden="true" />
                  {CLINIC.designation}
                </span>
                <span className="mt-1 block font-display text-2xl font-bold leading-tight sm:text-[1.7rem]">{CLINIC.doctor}</span>
              </figcaption>
            </figure>

            {/* Floating rating card */}
            <div className="animate-float absolute left-1 top-10 hidden rounded-2xl border border-line bg-white/95 p-3 shadow-lift backdrop-blur-sm sm:-left-10 sm:top-16 sm:block sm:rounded-3xl sm:p-5">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <span className="font-display text-2xl font-bold text-plum sm:text-3xl">{CLINIC.rating}</span>
                <span>
                  <Stars className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  <span className="mt-0.5 block text-[0.65rem] font-semibold text-muted sm:text-[0.7rem]">
                    {CLINIC.reviewCount} Google reviews
                  </span>
                </span>
              </div>
            </div>

            {/* Floating clinic chip */}
            <div className="animate-float-slow absolute -right-2 top-1/3 hidden items-center gap-2 rounded-full border border-line bg-white/95 py-2 pl-2.5 pr-4 shadow-card backdrop-blur-sm md:flex" aria-hidden="true">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-blush font-display text-[0.6rem] font-bold text-plum">SLV</span>
              <span className="text-xs font-bold text-plum">SLV Healthcare Clinic</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
