import { CLINIC } from "../data/clinic";

export default function Brand({ dark = false }: { dark?: boolean }) {
  return (
    <a href="#home" className="group flex items-center gap-3" aria-label={`${CLINIC.doctor} — ${CLINIC.name} — home`}>
      <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-plum font-display text-[0.95rem] font-bold tracking-wide text-ivory shadow-card ring-1 ring-white/10 transition-transform duration-300 group-hover:-translate-y-0.5">
        LP
        <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-ivory bg-rose" aria-hidden="true" />
      </span>
      <span className="min-w-0 leading-tight">
        <span className={`block truncate font-display text-[1.02rem] font-bold tracking-tight sm:text-[1.08rem] ${dark ? "text-white" : "text-plum"}`}>
          {CLINIC.doctor}
        </span>
        <span className={`block truncate text-[0.56rem] font-bold uppercase tracking-[0.17em] sm:text-[0.62rem] sm:tracking-[0.24em] ${dark ? "text-beige" : "text-rose"}`}>
          {CLINIC.name}
        </span>
      </span>
    </a>
  );
}
