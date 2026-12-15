import { ArrowRight, BadgeCheck, Check, Phone } from "lucide-react";
import { CLINIC } from "../data/clinic";
import Reveal from "./Reveal";
import Stars from "./Stars";
import DoctorImage from "./DoctorImage";

const POINTS = [
  "General healthcare consultations for everyday concerns",
  "Diabetes care consultations, with space for your questions",
  "Careful listening and clear communication at every visit",
  "A calm, comfortable experience for every patient",
];

export default function AboutSection() {
  return (
    <section id="about" className="overflow-hidden bg-ivory">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20 lg:px-8 lg:py-28">
        {/* Doctor photograph */}
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative mx-auto max-w-[26rem]">
            <div className="absolute -left-2 -top-2 h-full w-full rounded-b-[2rem] rounded-t-[999px] bg-blush sm:-left-4 sm:-top-4" aria-hidden="true" />
            <figure className="relative overflow-hidden rounded-b-[2rem] rounded-t-[999px] bg-blush shadow-lift ring-1 ring-white">
              <DoctorImage className="aspect-[2/3] w-full object-cover object-top" />
            </figure>
            <div className="absolute -bottom-5 left-1/2 w-[92%] -translate-x-1/2 rounded-3xl border border-line bg-white px-5 py-4 shadow-lift sm:left-auto sm:right-[-1.25rem] sm:w-auto sm:translate-x-0">
              <div className="flex items-center gap-3.5">
                <span className="font-display text-3xl font-bold text-plum">{CLINIC.rating}/5</span>
                <span>
                  <Stars className="h-3.5 w-3.5" />
                  <span className="mt-0.5 block text-[0.72rem] font-semibold text-muted">
                    {CLINIC.reviewCount} Google reviews
                  </span>
                </span>
              </div>
            </div>
          </div>
          <div className="h-10" aria-hidden="true" />
        </Reveal>

        {/* Copy */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-rose">
              <span className="h-px w-10 bg-rose" aria-hidden="true" />
              About the Doctor
            </p>
            <h2 className="mt-3 font-display text-[1.9rem] font-bold leading-[1.15] tracking-tight text-plum sm:text-[2.6rem] sm:leading-tight">
              Meet Dr. G. Laxmi Priya
            </h2>
            <p className="mt-3 flex items-center gap-1.5 font-display text-lg font-semibold italic text-rose">
              <BadgeCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
              {CLINIC.designation}
            </p>
          </Reveal>

          <Reveal delay={100}>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              {CLINIC.doctor} is a {CLINIC.designation.toLowerCase()} at {CLINIC.name} in Hyderabad, offering
              personalized general healthcare and diabetes care with a patient-first approach.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              Patients describe her as calm, friendly, and approachable — someone who takes the time to listen with
              patience, lets you express your concerns, and explains things clearly. That combination of careful
              listening and clear communication is at the heart of every consultation, helping patients feel
              comfortable and cared for.
            </p>
          </Reveal>

          <Reveal delay={180}>
            <ul className="mt-7 space-y-3.5">
              {POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[0.95rem] font-medium text-plum/85">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-plum text-ivory">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={CLINIC.phoneHref}
                className="inline-flex min-h-[3rem] items-center justify-center gap-2 rounded-full bg-plum px-6 py-3 text-sm font-bold text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-plum-deep sm:justify-start"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call the Clinic
              </a>
              <a
                href="#services"
                className="inline-flex min-h-[3rem] items-center justify-center gap-2 rounded-full border-2 border-plum/20 bg-white px-6 py-3 text-sm font-bold text-plum transition-all hover:-translate-y-0.5 hover:border-rose sm:justify-start"
              >
                View Healthcare Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
