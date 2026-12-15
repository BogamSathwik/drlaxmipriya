import { CLINIC } from "../data/clinic";

/**
 * Responsive doctor photograph: lightweight WebP sized for the viewport,
 * with the original PNG as a universal fallback. Same 2:3 proportions at
 * every size, so the layout never shifts or crops.
 */
export default function DoctorImage({
  className = "",
  eager = false,
}: {
  className?: string;
  eager?: boolean;
}) {
  return (
    <picture>
      <source
        media="(max-width: 639px)"
        srcSet="/images/dr-laxmi-priya-640.webp"
        type="image/webp"
      />
      <source srcSet="/images/dr-laxmi-priya-720.webp" type="image/webp" />
      <img
        src={CLINIC.image}
        alt={CLINIC.imageAlt}
        width={720}
        height={1080}
        decoding="async"
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        className={className}
      />
    </picture>
  );
}
