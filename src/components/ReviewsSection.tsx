import { ExternalLink, Quote } from "lucide-react";
import { CLINIC, REVIEW_EXCERPTS, REVIEW_THEMES } from "../data/clinic";
import Reveal from "./Reveal";
import Stars from "./Stars";

export default function ReviewsSection() {
  return (
    <section id="reviews" className="relative overflow-hidden bg-plum">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="ring-grid absolute inset-0 opacity-35" />
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-rose/20 blur-3xl" />
        <div className="absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <p className="absolute -top-4 right-4 select-none font-display text-[9rem] font-bold italic leading-none text-white/[0.04] sm:text-[13rem]">
          4.9
        </p>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-28">
        {/* Summary */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-beige">
              <span className="h-px w-10 bg-rose" aria-hidden="true" />
              Patient Reviews
            </p>
            <h2 className="mt-3 max-w-xl font-display text-[1.9rem] font-bold leading-[1.15] tracking-tight text-white sm:text-[2.6rem] sm:leading-tight">
              What patients say about <span className="italic text-beige">their care.</span>
            </h2>
            <div className="mt-6 flex flex-wrap gap-2" aria-label="Review themes">
              {REVIEW_THEMES.map((theme) => (
                <span
                  key={theme}
                  className="rounded-full border border-white/25 bg-white/[0.07] px-3.5 py-1.5 text-xs font-bold text-white/85"
                >
                  {theme}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="flex flex-col gap-3 rounded-[1.8rem] border border-white/15 bg-white/[0.07] p-5 backdrop-blur-md sm:flex-row sm:items-center sm:gap-5 sm:p-7">
              <p className="font-display text-5xl font-bold leading-none text-white sm:text-7xl" aria-label={`Rated ${CLINIC.rating} out of 5`}>
                {CLINIC.rating}
                <span className="text-2xl text-white/60 sm:text-3xl">/5</span>
              </p>
              <div>
                <Stars className="h-5 w-5" />
                <p className="mt-2 font-display text-lg font-bold text-white">Google Rating</p>
                <p className="text-sm font-medium text-beige">Based on {CLINIC.reviewCount} Google reviews</p>
                <a
                  href={CLINIC.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex min-h-[2.75rem] items-center gap-1.5 py-1 text-sm font-bold text-white underline decoration-rose decoration-2 underline-offset-4 transition-colors hover:text-beige"
                >
                  View more Google reviews
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Review cards */}
        <ul className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:gap-5 lg:grid-cols-2">
          {REVIEW_EXCERPTS.map((review, i) => (
            <Reveal as="li" key={review.quote} delay={i * 90}>
              <figure className="group flex h-full flex-col rounded-[1.8rem] bg-cream p-5 shadow-lift transition-all duration-300 hover:-translate-y-1.5 sm:p-8">
                <div className="flex items-center justify-between gap-3">
                  <Quote className="h-7 w-7 fill-rose text-rose" aria-hidden="true" />
                  <Stars />
                </div>
                <blockquote className="mt-4 flex-1 font-display text-[1.05rem] font-semibold leading-relaxed text-plum sm:text-[1.25rem] sm:leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 flex flex-wrap items-center gap-2 border-t border-blush pt-4">
                  <span className="rounded-full bg-blush px-3 py-1 text-xs font-bold text-plum">{review.tag}</span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted">Google review excerpt</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={180}>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <p className="max-w-xl text-sm leading-relaxed text-white/65">
              Excerpts shared from Google reviews for {CLINIC.name}. Individual experiences vary — read all reviews on
              Google for the full picture.
            </p>
            <a
              href={CLINIC.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[3rem] shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-plum shadow-lift transition-all hover:-translate-y-0.5 hover:bg-blush"
            >
              Read reviews on Google
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
