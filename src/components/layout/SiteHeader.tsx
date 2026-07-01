"use client";

import { useEffect, useState } from "react";
import { NAV, SITE, LINKS } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { ReserveModal } from "@/components/shared/ReserveModal";
import { PhoneIcon, CloseIcon, MenuIcon } from "@/components/shared/Icons";
import { useTrack } from "@/lib/track";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const track = useTrack();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const handleNav = (label: string) => {
    track("nav_click", { target: label });
    setOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        scrolled
          ? "bg-obsidian/95 backdrop-blur-sm border-b border-bark"
          : "bg-transparent"
      )}
    >
      <div className="container-px flex h-14 items-center justify-between lg:h-16">
        {/* Logo */}
        <a
          href="#top"
          onClick={() => handleNav("logo")}
          className="flex items-center gap-2 shrink-0"
          aria-label={`${SITE.name} — home`}
        >
          <span className="font-sans font-semibold text-xs uppercase tracking-[0.14em] text-smoke">
            FAM JAM
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => handleNav(item.label)}
              className="px-3 py-1.5 text-xs font-medium uppercase tracking-[0.01em] text-smoke/90 transition-color hover:text-warm-sand"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={LINKS.call}
            onClick={() => track("call_click", { source: "header" })}
            className="caption text-smoke/80 transition-color hover:text-warm-sand"
          >
            {SITE.phoneDisplay}
          </a>
          <ReserveModal
            trigger={
              <Button variant="ghost" size="md" className="text-smoke border-smoke/30">
                Reserve Now
              </Button>
            }
          />
        </div>

        {/* Mobile controls */}
        <div className="flex lg:hidden items-center gap-2">
          <a
            href={LINKS.call}
            onClick={() => track("call_click", { source: "header_mobile" })}
            aria-label="Call"
            className="flex h-8 w-8 items-center justify-center text-smoke/80 transition-color hover:text-warm-sand"
          >
            <PhoneIcon className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="flex h-8 w-8 items-center justify-center text-smoke/80 transition-color hover:text-warm-sand"
          >
            <MenuIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-obsidian/60 backdrop-blur-sm animate-[fade_0.15s_ease-out]"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          <div className="absolute right-0 top-0 h-full w-[85%] max-w-xs bg-charcoal border-l border-bark flex flex-col animate-[slideIn_0.2s_ease-out]">
            <div className="flex items-center justify-between p-5 border-b border-bark">
              <span className="caption text-smoke">Menu</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="text-stone hover:text-smoke"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-col p-4" aria-label="Mobile">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => handleNav(item.label)}
                  className="px-3 py-3 text-sm font-medium uppercase tracking-[0.01em] text-smoke/80 transition-color hover:text-warm-sand"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-auto p-5 space-y-3 border-t border-bark">
              <ReserveModal
                trigger={
                  <Button variant="ghost" size="md" className="w-full text-smoke border-smoke/30">
                    Reserve a Table
                  </Button>
                }
              />
              <a
                href={LINKS.call}
                onClick={() => { track("call_click", { source: "drawer" }); setOpen(false); }}
                className="block caption text-smoke/70"
              >
                {SITE.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
