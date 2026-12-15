import { Navigation, Phone } from "lucide-react";
import { CLINIC } from "../data/clinic";

export default function MobileActionBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-cream/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-10px_30px_-15px_rgba(73,54,59,0.45)] backdrop-blur-md sm:px-4 lg:hidden"
      aria-label="Quick actions"
    >
      <div className="mx-auto flex max-w-lg gap-2.5 sm:gap-3">
        <a
          href={CLINIC.phoneHref}
          aria-label={`Call ${CLINIC.name} at ${CLINIC.phoneDisplay}`}
          className="inline-flex min-h-[3.25rem] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-plum px-3 py-3.5 text-[0.9rem] font-bold text-white shadow-card active:bg-plum-deep sm:gap-2 sm:px-5 sm:text-[0.95rem]"
        >
          <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
          Call Clinic
        </a>
        <a
          href={CLINIC.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Get directions to ${CLINIC.name} on Google Maps`}
          className="inline-flex min-h-[3.25rem] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border-2 border-plum/25 bg-white px-3 py-3.5 text-[0.9rem] font-bold text-plum active:bg-blush/60 sm:gap-2 sm:px-5 sm:text-[0.95rem]"
        >
          <Navigation className="h-5 w-5 shrink-0" aria-hidden="true" />
          Directions
        </a>
      </div>
    </div>
  );
}
