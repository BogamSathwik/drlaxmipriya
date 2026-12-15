export const CLINIC = {
  name: "SLV Healthcare Clinic",
  doctor: "Dr. G. Laxmi Priya",
  designation: "General Physician & Diabetologist",
  phoneDisplay: "+91 86882 85112",
  phoneHref: "tel:+918688285112",
  rating: "4.9",
  reviewCount: 186,
  addressLines: [
    "SLV Healthcare Clinic, Dwarakamai Nagar Colony,",
    "Hyderabad, Telangana 500070, India",
  ],
  addressShort: "Dwarakamai Nagar Colony, Hyderabad, Telangana 500070",
  mapsUrl:
    "https://www.google.com/maps/place/Dr.+G.Laxmi+Priya+General+Physician+%26+Diabetologist/",
  mapEmbed: "https://www.google.com/maps?q=17.3295217,78.5836194&output=embed",
  image: "/images/dr-laxmi-priya.png",
  imageAlt:
    "Dr. G. Laxmi Priya, General Physician and Diabetologist at SLV Healthcare Clinic in Hyderabad, smiling with her arms folded and wearing a stethoscope",
} as const;

/** Supplied Google review excerpts — verbatim, no invented names. */
export const REVIEW_EXCERPTS = [
  {
    quote:
      "We had a very good experience during our visit to Dr. Laxmi Priya. She is very calm, friendly, and approachable, and takes the time to listen to patients with patience.",
    tag: "Friendly doctor",
  },
  {
    quote:
      "Dr. G. Laxmi Priya, great Physician. The best quality which I have seen in her is listening to the patient carefully and allowing the patient to express their concerns.",
    tag: "Patient listening",
  },
  {
    quote: "Homely environment and very attentive staff.",
    tag: "Homely environment",
  },
  {
    quote: "Good physician can consult for all diabetic conditions.",
    tag: "Diabetes care",
  },
] as const;

export const REVIEW_THEMES = [
  "Friendly doctor",
  "Diabetes treatment",
  "Patient listening",
  "Clear explanations",
  "Attentive staff",
  "Homely environment",
] as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Doctor", href: "#about" },
  { label: "Healthcare Services", href: "#services" },
  { label: "Reviews", href: "#reviews" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
] as const;
