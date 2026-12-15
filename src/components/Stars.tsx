import { Star } from "lucide-react";

export default function Stars({ className = "h-4 w-4", label }: { className?: string; label?: string }) {
  return (
    <span className="inline-flex items-center gap-0.5" role="img" aria-label={label ?? "Rated 4.9 out of 5 stars"}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`${className} fill-star text-star`} aria-hidden="true" />
      ))}
    </span>
  );
}
