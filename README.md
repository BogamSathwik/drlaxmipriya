# SLV Healthcare Clinic — Dr. G. Laxmi Priya Website

Premium, responsive website for **Dr. G. Laxmi Priya, General Physician & Diabetologist**, at **SLV Healthcare Clinic**,
Dwarakamai Nagar Colony, Hyderabad (4.9/5 from 186 Google reviews · +91 86882 85112).

Built with React + Vite + TypeScript + Tailwind CSS v4 + Lucide icons. Warm ivory / deep plum / muted rose identity
with Playfair Display headings and Plus Jakarta Sans body text. The doctor photograph
(`public/images/dr-laxmi-priya.png`) is the real supplied photograph of Dr. G. Laxmi Priya — no stock photography,
no generated imagery.

## Run locally

```bash
npm install
npm run dev      # development server (http://localhost:5173)
npm run build    # production build -> dist/
npm run preview  # preview the production build
npm run lint
```

## Structure

- `src/data/clinic.ts` — single source of truth: doctor and clinic names, designation, phone
  (`tel:+918688285112`), address, Google Maps listing URL, map embed (17.3295217, 78.5836194), 4.9/186 rating,
  the four supplied Google review excerpts (verbatim), and review themes.
- `src/components/` — `Navbar`, `HeroSection` (editorial split layout with the doctor's arch portrait),
  `ServicesSection` (General Physician Consultations & Diabetes Care), `AboutSection` ("Meet Dr. G. Laxmi Priya"),
  `ReviewsSection` (4.9/5 · 186 Google reviews, review cards, link to more Google reviews), `LocationSection`
  (embedded Google Map), `ContactSection` (call/directions + clearly labelled demo appointment form — no booking
  backend connected), `Footer`, `MobileActionBar` (sticky Call / Directions on mobile), plus shared `Brand`,
  `Stars`, and `Reveal` (IntersectionObserver scroll animation).
- `index.html` — SEO title/meta, Open Graph, geo tags, and `MedicalClinic` JSON-LD structured data using only
  confirmed information (no invented opening hours or qualifications).

## Content guardrails

Google lists the clinic as open 24 hours; the site always adds *"please call to confirm availability."* No invented
qualifications, experience, fees, procedures, treatment packages, diagnostic facilities, or additional specialties
are published. Review excerpts are labelled as Google review excerpts with no invented patient names, and the site
does not imply every Google review is positive. The appointment form is explicitly a demo — it does not confirm
bookings.

## Owner verification needed (not invented on this site)

Doctor qualifications & registration, consultation fees, genuine clinic interior photographs, and a working
appointment-booking integration if online booking is desired.
