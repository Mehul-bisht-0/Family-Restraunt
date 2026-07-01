"use client";

import { useState } from "react";
import { MENU_CATEGORIES, MENU_ITEMS, LINKS, SITE } from "@/content/site";
import { SectionHeading } from "../shared/SectionHeading";
import { Reveal } from "../shared/Reveal";
import { Button } from "../ui/Button";
import { PlateIcon, LeafIcon } from "../shared/Icons";
import { useTrack } from "@/lib/track";
import { cn } from "@/lib/utils";

export function Menu() {
  const [active, setActive] = useState<string>("tandoori");
  const track = useTrack();

  const visibleItems = MENU_ITEMS.filter((i) => i.category === active);
  const featured = MENU_ITEMS.filter((i) => i.badge).slice(0, 6);

  return (
    <section id="menu" className="relative py-20 lg:py-28">
      <div className="container-px">
        <SectionHeading
          left="OUR MENU"
          title="A World of Pure Vegetarian Flavors"
        />

        {/* Avg for two + featured badges */}
        <Reveal className="mx-auto mt-6 flex max-w-fit items-center gap-3">
          <span className="chip chip-cream">
            <PlateIcon className="h-4 w-4 text-ember" />
            Avg. for two: {SITE.avgForTwo}
          </span>
          <span className="chip chip-leaf">
            <LeafIcon className="h-4 w-4" />
            {SITE.priceRange} · Pure Veg
          </span>
        </Reveal>

        {/* Category chips */}
        <Reveal className="mt-10">
          <div className="scroll-rail flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center">
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActive(cat.id);
                  track("menu_section_view", { category: cat.name });
                }}
                className={cn(
                  "chip shrink-0",
                  active === cat.id
                    ? "bg-charcoal border-charcoal text-smoke"
                    : "border-taupe text-charcoal"
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Featured dishes */}
        <div className="mt-14">
          <Reveal className="mb-5 flex items-center justify-center gap-2">
            <span className="overline-light">FEATURED</span>
          </Reveal>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((item, i) => (
              <Reveal key={item.name} delay={i * 60}>
                <div className="card h-full overflow-hidden">
                  {/* Visual placeholder */}
                  <div className="relative h-40 overflow-hidden bg-gradient-to-br from-smoke via-ember/10 to-charcoal/10">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <PlateIcon className="h-24 w-24 text-charcoal/30" />
                    </div>
                    {item.badge && (
                      <span className="absolute left-4 top-4 chip bg-ember text-obsidian border-ember">
                        {item.badge}
                      </span>
                    )}
                    <span className="absolute right-4 top-4 chip chip-leaf">
                      <LeafIcon className="h-3 w-3" /> VEG
                    </span>
                  </div>
                  <div className="p-5">
                    <h4 className="heading-sm text-charcoal">{item.name}</h4>
                    <p className="mt-2 body-text text-stone">{item.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Category list */}
        <div className="mt-16">
          <Reveal className="mb-6 text-center">
            <h3 className="heading text-charcoal">
              {MENU_CATEGORIES.find((c) => c.id === active)?.name}
            </h3>
            <p className="mt-1 caption text-stone">{visibleItems.length} dishes</p>
          </Reveal>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-taupe bg-taupe sm:grid-cols-2">
            {visibleItems.length > 0 ? (
              visibleItems.map((item, i) => (
                <Reveal
                  key={item.name}
                  delay={(i % 2) * 50}
                  className="flex items-start gap-3 bg-warm-sand p-5"
                >
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-sm bg-ember" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="heading-sm text-charcoal">{item.name}</h4>
                      {item.badge && (
                        <span className="chip chip-leaf text-[0.65rem] px-2 py-0.5">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 body-text text-stone">{item.desc}</p>
                  </div>
                </Reveal>
              ))
            ) : (
              <div className="bg-warm-sand p-8 text-center caption text-stone sm:col-span-2">
                Menu coming soon — meanwhile, browse our full menu on Zomato or Swiggy.
              </div>
            )}
          </div>
        </div>

        {/* Order CTAs */}
        <Reveal className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            variant="ghost-ember"
            size="lg"
            href={LINKS.swiggy}
            onClick={() => track("order_platform_click", { platform: "Swiggy" })}
          >
            Order on Swiggy
          </Button>
          <Button
            variant="ghost-light"
            size="lg"
            href={LINKS.zomato}
            onClick={() => track("order_platform_click", { platform: "Zomato" })}
          >
            View on Zomato
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
