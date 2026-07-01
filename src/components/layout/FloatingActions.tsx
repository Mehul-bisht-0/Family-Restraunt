"use client";

import { useEffect, useState } from "react";
import { SITE, LINKS } from "@/content/site";
import { PhoneIcon, WhatsappIcon } from "@/components/shared/Icons";
import { useTrack } from "@/lib/track";
import { cn } from "@/lib/utils";

export function FloatingActions() {
  const [show, setShow] = useState(false);
  const track = useTrack();

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        "lg:hidden fixed inset-x-0 bottom-0 z-30 px-4 pb-4 pt-2 transition-all duration-300",
        show ? "translate-y-0 opacity-100" : "translate-y-24 opacity-0 pointer-events-none"
      )}
    >
      <div className="mx-auto flex max-w-xs items-center gap-2 border border-taupe bg-charcoal/95 p-2 backdrop-blur-sm">
        <a
          href={LINKS.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("whatsapp_click", { source: "floating" })}
          className="flex flex-1 items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-medium uppercase tracking-[0.01em] text-smoke transition-color hover:bg-obsidian"
        >
          <WhatsappIcon className="h-4 w-4" />
          WhatsApp
        </a>
        <span className="h-5 w-px bg-bark" aria-hidden />
        <a
          href={LINKS.call}
          onClick={() => track("call_click", { source: "floating" })}
          aria-label={`Call ${SITE.name}`}
          className="flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-medium uppercase tracking-[0.01em] text-ember transition-color hover:bg-obsidian"
        >
          <PhoneIcon className="h-4 w-4" />
          Call
        </a>
      </div>
    </div>
  );
}
