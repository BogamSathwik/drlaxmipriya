import { ArrowRight, Check, HeartPulse, Phone, Stethoscope } from "lucide-react";
import { CLINIC } from "../data/clinic";
import Reveal from "./Reveal";

const SERVICES = [
  {
    number: "01",
    icon: Stethoscope,
    title: "General Physician Consultations",
    text: "Consultations with Dr. G. Laxmi Priya, General Physician in Hyderabad, for everyday health concerns — with time to listen and clear explanations.",
    points: [
      "Consultations for common day-to-day health concerns",
      "Patient listening, at your pace and in your words",
      "Clear guidance on next steps after your visit",
    ],
  },
  {
    number: "02",
    icon: HeartPulse,
    title: "Diabetes Care",
    text: "Diabetes care consultations with a Diabetologist in Hyderabad. Patients appreciate being able to consult Dr. Laxmi Priya for diabetic conditions.",
    points: [
      "Consultations for diabetic conditions",
      "Space to express your concerns and questions",
      "Calm, patient-focused discussion of your care",
    ],
  },
] as const;

export default function ServicesSection() {
  return (
    <section id="services" className="relative bg-cream">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-rose">
                <span className="h-px w-10 bg-rose" aria-hidden="true" />
                Healthcare Services
              </p>
              <h2 className="mt-3 font-display text-[1.9rem] font-bold leading-tight tracking-tight text-plum sm:text-[2.6rem]">
                Everyday care, and diabetes care <span className="whitespace-nowrap italic text-rose">— under one roof.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              Two focused areas of care at {CLINIC.name}, serving Hyderabad including Vanasthalipuram and nearby
              neighbourhoods.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 lg:grid-cols-2 lg:gap-7">
          {SERVICES.map((service, i) => (
            <Reveal key={service.title} delay={i * 120}>
              <article className="group relative h-full overflow-hidden rounded-[2rem] border border-line bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-rose/60 hover:shadow-lift sm:p-10">
                <span
                  className="pointer-events-none absolute -right-1 -top-4 select-none font-display text-[4.75rem] font-bold leading-none text-blush/60 transition-colors duration-300 group-hover:text-blush sm:-right-2 sm:-top-6 sm:text-[6.5rem]"
                  aria-hidden="true"
                >
                  {service.number}
                </span>
                <span className="relative grid h-14 w-14 place-items-center rounded-full bg-blush text-plum shadow-sm transition-transform duration-300 group-hover:scale-110">
                  <service.icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="relative mt-5 font-display text-[1.4rem] font-bold leading-snug text-plum sm:mt-6 sm:text-3xl">
                  {service.title}
                </h3>
                <p className="relative mt-3 leading-relaxed text-muted">{service.text}</p>
                <ul className="relative mt-6 space-y-2.5 border-t border-blush/70 pt-6">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-[0.95rem] font-medium text-plum/85">
                      <Check className="mt-0.5 h-4.5 w-4.5 shrink-0 text-rose" strokeWidth={3} aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[1.6rem] border border-beige bg-ivory px-6 py-6 sm:flex-row sm:items-center sm:px-8">
            <p className="max-w-xl leading-relaxed text-muted">
              <span className="font-bold text-plum">Not sure where to begin?</span> Call the clinic and tell us what
              you need — we will guide you to the right consultation.
            </p>
            <a
              href={CLINIC.phoneHref}
              className="inline-flex min-h-[3rem] shrink-0 items-center justify-center gap-2 rounded-full bg-plum px-6 py-3 text-sm font-bold text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-plum-deep"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {CLINIC.phoneDisplay}
              <ArrowRight className="h-4 w-4 opacity-80" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
