"use client";

import { NAV, SITE, LINKS } from "@/content/site";
import { PhoneIcon, PinIcon, ClockIcon } from "@/components/shared/Icons";
import { useTrack } from "@/lib/track";

const ORDER_LINKS = [
  { label: "Zomato", href: LINKS.zomato },
  { label: "Swiggy", href: LINKS.swiggy },
  { label: "Magicpin", href: LINKS.magicpin },
  { label: "District", href: LINKS.district },
];

export function SiteFooter() {
  const track = useTrack();

  return (
    <footer className="relative bg-charcoal text-smoke">
      <div className="container-px py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-5 space-y-5">
            <p className="font-sans font-semibold text-xs uppercase tracking-[0.14em]">
              FAM JAM
            </p>
            <p className="heading text-warm-sand text-2xl">
              &ldquo;{SITE.tagline}&rdquo;
            </p>
            <p className="body-text body-text-on-dark text-sm leading-relaxed max-w-sm">
              {SITE.positioning}. A 100% pure vegetarian family restaurant in
              Sector 11, Dwarka — trusted by hundreds of families for everyday
              dining and unforgettable celebrations.
            </p>
            <div className="flex gap-2">
              <span className="tag tag-dark">100% Pure Veg</span>
              <span className="tag tag-dark">Dwarka&apos;s #1</span>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-3 space-y-4">
            <p className="caption overline-muted">Explore</p>
            <ul className="space-y-2">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-sm font-medium text-smoke/80 transition-color hover:text-warm-sand">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Order + contact */}
          <div className="lg:col-span-4 space-y-4">
            <p className="caption overline-muted">Connect &amp; Order</p>
            <ul className="space-y-2">
              {ORDER_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track("order_platform_click", { platform: l.label })}
                    className="text-sm font-medium text-smoke/80 transition-color hover:text-ember"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="space-y-2 pt-2 text-sm text-smoke/70">
              <a
                href={LINKS.call}
                onClick={() => track("call_click", { source: "footer" })}
                className="flex items-center gap-2 transition-color hover:text-warm-sand"
              >
                <PhoneIcon className="h-3.5 w-3.5 text-ember" />
                {SITE.phoneDisplay}
              </a>
              <a
                href={LINKS.directions}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("map_click", { source: "footer" })}
                className="flex items-start gap-2 transition-color hover:text-warm-sand"
              >
                <PinIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ember" />
                {SITE.addressFull}
              </a>
              <p className="flex items-center gap-2">
                <ClockIcon className="h-3.5 w-3.5 text-ember" />
                {SITE.hoursFull}
              </p>
            </div>
          </div>
        </div>

        <hr className="divider divider-dark my-10" />

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="caption text-stone">
            © {new Date().getFullYear()} {SITE.name}. Vashisth Enterprises. All rights reserved.
          </p>
          <p className="caption text-stone">
            Crafted in Dwarka, New Delhi
          </p>
        </div>
      </div>
    </footer>
  );
}
