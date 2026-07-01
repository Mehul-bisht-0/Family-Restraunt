import { SectionHeading } from "../shared/SectionHeading";
import { Reveal } from "../shared/Reveal";
import { TRUST_CARDS } from "@/content/site";
import { MotifIcon } from "../shared/Icons";

export function About() {
  return (
    <section id="about" className="relative py-20 lg:py-28">
      <div className="container-px">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: Content */}
          <div className="space-y-6">
            <SectionHeading
              left="OUR STORY"
              right="PURE VEG"
              title="A Place Where Every Meal Tells a Story"
            />
            <Reveal className="space-y-4">
              <p className="body-text">
                At FAM JAM, every dish is a celebration of <strong>100% pure vegetarian cooking</strong> — North Indian classics, Indo-Chinese favourites and a generous multicuisine spread, all made fresh and honestly.
              </p>
              <p className="body-text">
                We've become the trusted table for Dwarka families — for quiet weeknight dinners, lively birthday parties, kitty gatherings, corporate dinners and leisurely Sunday lunches.
              </p>
              <p className="body-text">
                Over the years we've hosted hundreds of memorable events, earning the trust of families who return to us again and again for the food they love and the warmth they remember.
              </p>
            </Reveal>
          </div>

          {/* Right: Trust cards grid */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:gap-5">
            {TRUST_CARDS.map((card, i) => (
              <Reveal key={card.label} delay={i * 70}>
                <div className="card flex flex-col items-center gap-3 p-5 text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-sm bg-smoke text-ember">
                    <MotifIcon name={card.icon} className="h-6 w-6" />
                  </span>
                  <span className="caption text-charcoal leading-snug">
                    {card.label}
                  </span>
                </div>
              </Reveal>
            ))}
            {/* Recognition card */}
            <Reveal delay={350}>
              <div className="card card-dark flex flex-col items-center gap-2 p-5 text-center">
                <span className="heading text-smoke">90</span>
                <span className="caption text-warm-sand leading-snug">
                  OF 4,499 VEG RESTAURANTS IN DELHI
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
