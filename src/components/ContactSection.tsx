import { useState, type FormEvent } from "react";
import { CalendarCheck, CheckCircle2, MapPin, Navigation, Phone } from "lucide-react";
import { CLINIC } from "../data/clinic";
import Reveal from "./Reveal";
import Stars from "./Stars";

const inputClass =
  "w-full touch-manipulation rounded-2xl border border-line bg-cream px-4 py-3 text-base font-medium text-plum placeholder:text-muted/70 outline-none transition-all focus:border-rose focus:ring-2 focus:ring-rose/30";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-ivory">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-plum px-4 py-8 shadow-lift sm:rounded-[2.4rem] sm:px-10 sm:py-12 lg:px-14 lg:py-16">
            <div className="ring-grid pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />
            <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border-[2.5rem] border-white/10" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-rose/20 blur-3xl" aria-hidden="true" />

            <div className="relative grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
              {/* Contact details */}
              <div>
                <div className="flex items-center gap-3">
                  <Stars className="h-5 w-5" />
                  <span className="text-sm font-bold text-white">
                    {CLINIC.rating}/5 · {CLINIC.reviewCount} Google reviews
                  </span>
                </div>
                <h2 className="mt-4 font-display text-[1.9rem] font-bold leading-[1.15] tracking-tight text-white sm:text-5xl sm:leading-tight">
                  Let&rsquo;s Take Care of <span className="italic text-beige">Your Health.</span>
                </h2>
                <p className="mt-4 max-w-xl leading-relaxed text-white/75">
                  Questions about visiting {CLINIC.name}, directions, or today&rsquo;s availability? A quick call is
                  the fastest way to reach us — we&rsquo;re here to listen.
                </p>

                <dl className="mt-8 space-y-4 text-sm">
                  <div>
                    <dt className="sr-only">Doctor</dt>
                    <dd className="font-display text-xl font-bold text-white">
                      {CLINIC.doctor}
                      <span className="mt-0.5 block font-sans text-sm font-semibold text-beige">{CLINIC.designation}</span>
                    </dd>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-beige" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-beige">Phone</dt>
                      <dd>
                        <a href={CLINIC.phoneHref} className="inline-flex min-h-[2.75rem] items-center text-base font-bold text-white underline-offset-4 hover:underline">
                          {CLINIC.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-beige" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-beige">Address</dt>
                      <dd className="leading-relaxed text-white/85">{CLINIC.addressShort}, India</dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a
                    href={CLINIC.phoneHref}
                    className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-plum shadow-card transition-all hover:-translate-y-0.5 hover:bg-blush"
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Call Clinic
                  </a>
                  <a
                    href={CLINIC.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-full border-2 border-white/40 px-6 py-3.5 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-white/10"
                  >
                    <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Get Directions
                  </a>
                </div>
              </div>

              {/* Demo appointment form */}
              <div className="rounded-[1.8rem] bg-white p-5 shadow-lift sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="flex items-center gap-2 font-display text-xl font-bold text-plum">
                    <CalendarCheck className="h-5 w-5 text-rose" aria-hidden="true" />
                    Request an Appointment
                  </h3>
                  <span className="rounded-full bg-blush px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-plum">
                    Demo form
                  </span>
                </div>

                {submitted ? (
                  <div className="mt-6 rounded-2xl border border-beige bg-cream p-5" role="status">
                    <p className="flex items-start gap-2.5 font-bold text-plum">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-rose" aria-hidden="true" />
                      Thank you for your details.
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      This is a <strong className="text-plum">demo form</strong> and does not book a real appointment.
                      Please call{" "}
                      <a href={CLINIC.phoneHref} className="font-bold text-plum underline underline-offset-4">
                        {CLINIC.phoneDisplay}
                      </a>{" "}
                      to book your visit with {CLINIC.doctor}.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-4 text-sm font-bold text-plum underline decoration-rose decoration-2 underline-offset-4 hover:text-rose"
                    >
                      Send another request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} className="mt-6 space-y-4">
                    <div>
                      <label htmlFor="demo-name" className="mb-1.5 block text-sm font-bold text-plum">
                        Your name
                      </label>
                      <input id="demo-name" name="name" type="text" autoComplete="name" required placeholder="Full name" className={inputClass} />
                    </div>
                    <div>
                      <label htmlFor="demo-phone" className="mb-1.5 block text-sm font-bold text-plum">
                        Phone number
                      </label>
                      <input id="demo-phone" name="phone" type="tel" autoComplete="tel" required placeholder="+91 …" className={inputClass} />
                    </div>
                    <div>
                      <label htmlFor="demo-time" className="mb-1.5 block text-sm font-bold text-plum">
                        Preferred time <span className="font-semibold text-muted">(optional)</span>
                      </label>
                      <input id="demo-time" name="preferredTime" type="text" placeholder="e.g. Tomorrow morning" className={inputClass} />
                    </div>
                    <div>
                      <label htmlFor="demo-message" className="mb-1.5 block text-sm font-bold text-plum">
                        How can we help? <span className="font-semibold text-muted">(optional)</span>
                      </label>
                      <textarea id="demo-message" name="message" rows={3} placeholder="Briefly describe your concern…" className={`${inputClass} resize-none`} />
                    </div>
                    <button
                      type="submit"
                      className="inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2 rounded-full bg-plum px-6 py-3.5 text-base font-bold text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-plum-deep"
                    >
                      <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                      Request Callback
                    </button>
                    <p className="text-center text-xs leading-relaxed text-muted">
                      Demo form only — no booking backend is connected. For a confirmed appointment, please call the
                      clinic.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
