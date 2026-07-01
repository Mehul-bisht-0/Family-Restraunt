"use client";

import { EVENTS, EVENT_TESTIMONIAL, LINKS } from "@/content/site";
import { SectionHeading } from "../shared/SectionHeading";
import { Reveal } from "../shared/Reveal";
import { Button } from "../ui/Button";
import { ReserveModal } from "../shared/ReserveModal";
import { MotifIcon, UsersIcon } from "../shared/Icons";
import { useTrack } from "@/lib/track";

export function Events() {
  const track = useTrack();

  return (
    <section id="events" className="relative overflow-hidden py-20 lg:py-28 bg-charcoal">
      <div className="container-px relative">
        <SectionHeading
          left="EVENTS & CELEBRATIONS"
          title="Host Your Next Celebration With Us"
        />

        {/* Event cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EVENTS.map((ev, i) => (
            <Reveal
              key={ev.title}
              delay={i * 80}
              className="card card-dark h-full"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-sm bg-warm-sand/10 text-ember">
                <MotifIcon name={ev.icon} className="h-7 w-7" />
              </span>
              <h3 className="mt-5 heading-sm text-smoke">{ev.title}</h3>
              <p className="mt-2 body-text text-warm-sand">{ev.desc}</p>
            </Reveal>
          ))}
        </div>

        {/* Capacity + testimonial */}
        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-5 flex flex-col justify-center gap-4 card card-dark">
            <span className="flex h-12 w-12 items-center justify-center rounded-sm bg-ember text-obsidian">
              <UsersIcon className="h-6 w-6" />
            </span>
            <p className="heading text-smoke">
              Up to 75–80 guests
            </p>
            <p className="body-text text-warm-sand">
              Spacious seating, dedicated service, and a pure-veg menu built for celebrations of every size.
            </p>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7 card card-sand">
            <div className="flex gap-1 mb-3">
              {[...Array(EVENT_TESTIMONIAL.rating)].map((_, i) => (
                <span key={i} className="text-ember">★</span>
              ))}
            </div>
            <blockquote className="heading-sm text-charcoal">
              “{EVENT_TESTIMONIAL.quote}”
            </blockquote>
            <p className="mt-4 caption text-stone">
              — {EVENT_TESTIMONIAL.author} / {EVENT_TESTIMONIAL.source}
            </p>
          </Reveal>
        </div>

        {/* CTAs */}
        <Reveal className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ReserveModal
            purpose="Event / Party Booking"
            trigger={
              <Button variant="ghost-ember" size="lg">
                WhatsApp Enquiry
              </Button>
            }
          />
          <Button
            variant="ghost"
            size="lg"
            href={LINKS.call}
            onClick={() => track("event_enquiry_click", { source: "call" })}
          >
            Call to Book
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
