"use client";

import {
  useEffect,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** delay in ms before transition triggers (stagger) */
  delay?: number;
  as?: ElementType;
}

// On the server (or if IntersectionObserver is unavailable) we render visible
// immediately so content is never hidden.
const supportsIO =
  typeof window !== "undefined" && typeof IntersectionObserver !== "undefined";

/**
 * Fade-up on scroll into view. Uses IntersectionObserver + CSS, so it's
 * lightweight and automatically disabled under prefers-reduced-motion
 * (handled in globals.css).
 */
export function Reveal({ children, className, delay = 0, as: Tag = "div" }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(!supportsIO);

  useEffect(() => {
    if (!supportsIO) return;
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      className={cn("reveal", visible && "is-visible", className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
