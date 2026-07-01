import { StarIcon } from "@/components/shared/Icons";
import { cn } from "@/lib/utils";

export function StarRating({
  rating,
  className,
  starClassName,
}: {
  rating: number;
  className?: string;
  starClassName?: string;
}) {
  return (
    <div
      className={cn("inline-flex items-center gap-0.5 text-ember", className)}
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon
          key={i}
          className={cn(
            "h-4 w-4",
            i < Math.round(rating) ? "opacity-100" : "opacity-20",
            starClassName
          )}
        />
      ))}
    </div>
  );
}
