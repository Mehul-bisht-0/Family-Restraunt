import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  /** Small caps overline (left flank) */
  left?: string;
  /** Small caps overline (right flank) */
  right?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  left,
  right,
  title,
  subtitle,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-2",
        align === "center" ? "items-center text-center mx-auto" : "items-start text-left",
        className
      )}
    >
      {/* Flanking overline labels */}
      {(left || right) && (
        <div className={cn("flex w-full items-center justify-between", align === "center" && "justify-center gap-6")}>
          {left && <span className={cn("overline", align === "left" && "overline-light")}>{left}</span>}
          <span className="hidden sm:block h-px flex-1 bg-taupe/40" />
          {right && <span className={cn("overline", align === "left" ? "overline-muted" : "")}>{right}</span>}
        </div>
      )}
      <h2 className={cn(
        "heading-lg text-charcoal",
        "text-[2.6rem] sm:text-[3.4rem] lg:text-[4.2rem]",
      )}>
        {title}
      </h2>
      {subtitle && (
        <p className="body-text mt-1">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
