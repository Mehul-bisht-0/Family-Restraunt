"use client";

import { useState } from "react";
import {
  GALLERY_FILTERS,
  GALLERY_ITEMS,
  LINKS,
  type GalleryCategory,
} from "@/content/site";
import { SectionHeading } from "../shared/SectionHeading";
import { Reveal } from "../shared/Reveal";
import { Button } from "../ui/Button";
import { PlateIcon, WhatsappIcon } from "../shared/Icons";
import { useTrack } from "@/lib/track";
import { cn } from "@/lib/utils";

const ACCENT: Record<string, string> = {
  saffron: "from-ember/30 via-ember/15 to-smoke",
  terracotta: "from-charcoal/30 via-charcoal/15 to-smoke",
  leaf: "from-ember/25 via-ember/10 to-smoke",
};

export function Gallery() {
  const [filter, setFilter] = useState<GalleryCategory>("all");
  const track = useTrack();

  const items =
    filter === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((i) => i.category === filter);

  return (
    <section id="gallery" className="relative py-20 lg:py-28 bg-smoke">
      <div className="container-px">
        <SectionHeading
          left="GALLERY"
          title="Moments at FAM JAM"
        />

        {/* Filters */}
        <Reveal className="mt-8">
          <div className="scroll-rail flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center">
            {GALLERY_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setFilter(f.id);
                  track("gallery_interaction", { filter: f.label });
                }}
                className={cn(
                  "chip shrink-0",
                  filter === f.id
                    ? "bg-charcoal border-charcoal text-smoke"
                    : "border-taupe text-charcoal"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((item, i) => (
            <Reveal
              key={item.label + i}
              delay={(i % 4) * 60}
              className={cn(
                "group relative aspect-square overflow-hidden rounded-sm border border-taupe sm:aspect-[4/5]",
                "lg:first:col-span-2 lg:first:row-span-2 lg:first:aspect-auto"
              )}
            >
              {/* Placeholder visual — gradient plate */}
              <div
                className={cn(
                  "absolute inset-0 bg-gradient-to-br transition-transform duration-500 group-hover:scale-105",
                  ACCENT[item.accent] ?? ACCENT.saffron
                )}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <PlateIcon className="h-16 w-16 text-charcoal/30 transition-transform duration-500 group-hover:scale-110 sm:h-20 sm:w-20" />
              </div>
              {/* Label overlay */}
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <p className="p-4 caption text-smoke">{item.label}</p>
              </div>
              {/* Always-visible label on small screens (no hover) */}
              <p className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-charcoal/70 to-transparent p-3 text-xs caption text-smoke sm:opacity-0 sm:group-hover:opacity-100">
                <span className="sm:hidden">{item.label}</span>
              </p>
            </Reveal>
          ))}
        </div>

        {/* CTA */}
        <Reveal className="mt-10 flex justify-center">
          <Button
            variant="ghost-ember"
            size="lg"
            href={LINKS.whatsapp}
            onClick={() => track("gallery_interaction", { action: "send_photo" })}
          >
            <WhatsappIcon className="h-5 w-5" />
            Send Us Your Photo
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
