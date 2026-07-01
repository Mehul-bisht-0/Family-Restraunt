"use client";

import { SITE, LINKS, AMENITIES } from "@/content/site";
import { SectionHeading } from "../shared/SectionHeading";
import { Reveal } from "../shared/Reveal";
import { Button } from "../ui/Button";
import { ReserveModal } from "../shared/ReserveModal";
import {
  PhoneIcon,
  WhatsappIcon,
  PinIcon,
  ClockIcon,
  LeafIcon,
  CheckIcon,
} from "../shared/Icons";
import { useTrack } from "@/lib/track";

export function Contact() {
  const track = useTrack();

  return (
    <section id="contact" className="relative py-20 lg:py-28">
      <div className="container-px">
        <SectionHeading
          left="VISIT US"
          title="Come Dine With Us"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Info card */}
          <Reveal className="card flex flex-col gap-6">
            <div>
              <p className="heading text-charcoal">{SITE.name}</p>
              <p className="mt-1 caption text-ember">
                Pure Vegetarian · Family Restaurant · Multicuisine
              </p>
            </div>

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-charcoal text-ember">
                  <PinIcon className="h-5 w-5" />
                </span>
                <span className="body-text text-charcoal">
                  <span className="block caption text-stone">Address</span>
                  {SITE.addressFull}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-charcoal text-ember">
                  <PhoneIcon className="h-5 w-5" />
                </span>
                <span className="body-text text-charcoal">
                  <span className="block caption text-stone">Phone</span>
                  <a
                    href={LINKS.call}
                    onClick={() => track("call_click", { source: "contact" })}
                    className="font-semibold transition-colors hover:text-ember"
                  >
                    {SITE.phoneDisplay}
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-charcoal text-ember">
                  <ClockIcon className="h-5 w-5" />
                </span>
                <span className="body-text text-charcoal">
                  <span className="block caption text-stone">Hours</span>
                  {SITE.hoursFull}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-charcoal text-ember">
                  <LeafIcon className="h-5 w-5" />
                </span>
                <span className="body-text text-charcoal">
                  <span className="block caption text-stone">Cuisine</span>
                  {SITE.cuisine.join(" · ")} (100% Vegetarian)
                </span>
              </li>
            </ul>

            {/* Amenities */}
            <div>
              <p className="mb-2.5 caption text-stone">Amenities</p>
              <div className="flex flex-wrap gap-2">
                {AMENITIES.map((a) => (
                  <span key={a} className="chip chip-cream">
                    <CheckIcon className="h-3.5 w-3.5 text-ember" />
                    {a}
                  </span>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="mt-auto grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <Button
                variant="ghost-ember"
                size="md"
                href={LINKS.call}
                onClick={() => track("call_click", { source: "contact_btn" })}
              >
                <PhoneIcon className="h-4 w-4" />
                Call Now
              </Button>
              <Button
                variant="ghost-light"
                size="md"
                href={LINKS.whatsapp}
                onClick={() => track("whatsapp_click", { source: "contact_btn" })}
              >
                <WhatsappIcon className="h-4 w-4" />
                WhatsApp
              </Button>
              <Button
                variant="ghost-light"
                size="md"
                href={LINKS.directions}
                onClick={() => track("map_click", { source: "contact_btn" })}
              >
                <PinIcon className="h-4 w-4" />
                Directions
              </Button>
            </div>
          </Reveal>

          {/* Map preview + reserve CTA */}
          <Reveal delay={120} className="flex flex-col gap-6">
            <a
              href={LINKS.directions}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("map_click", { source: "map_card" })}
              className="group relative block flex-1 overflow-hidden rounded-sm border border-taupe"
              aria-label="Open FAM JAM on Google Maps"
            >
              {/* Stylised map preview */}
              <div className="absolute inset-0 bg-gradient-to-br from-ember/20 via-smoke to-charcoal/20" />
              <MapGrid />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <span className="relative flex h-12 w-12 items-center justify-center">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-sm bg-ember/40" />
                  <span className="relative flex h-10 w-10 items-center justify-center rounded-sm border-4 border-smoke bg-ember text-obsidian">
                    <PinIcon className="h-5 w-5" />
                  </span>
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/80 to-transparent p-5">
                <p className="caption text-smoke">{SITE.addressShort}</p>
                <p className="caption text-warm-sand/80">
                  Sector 11, Dwarka · Tap to open in Maps →
                </p>
              </div>
            </a>

            {/* Reserve CTA card */}
            <div className="card card-dark">
              <h3 className="heading-sm text-smoke">Ready to join us?</h3>
              <p className="mt-1.5 body-text text-warm-sand">
                Reserve your table or enquiry in under a minute — confirmed on
                WhatsApp.
              </p>
              <div className="mt-4">
                <ReserveModal
                  trigger={
                    <Button variant="ghost-ember" size="md" className="w-full sm:w-auto">
                      Reserve a Table
                    </Button>
                  }
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Subtle street-grid motif behind the map preview. */
function MapGrid() {
  return (
    <svg
      className="absolute inset-0 h-full w-full text-ember/15"
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="mapgrid" width="48" height="48" patternUnits="userSpaceOnUse">
          <path d="M48 0H0V48" fill="none" stroke="currentColor" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#mapgrid)" />
      <path
        d="M0 110 Q 200 80 400 130 T 800 120"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        opacity="0.6"
      />
      <path
        d="M120 0 L 150 300"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        opacity="0.5"
      />
    </svg>
  );
}
