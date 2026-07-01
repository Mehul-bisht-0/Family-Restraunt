import { SectionHeading } from "../shared/SectionHeading";
import { Reveal } from "../shared/Reveal";
import { LeafIcon } from "../shared/Icons";

export function Founder() {
  return (
    <section className="relative py-20 lg:py-28 bg-smoke">
      <div className="container-px relative">
        <SectionHeading
          left="OUR PHILOSOPHY"
          title="A Message From Our Founder"
        />

        <Reveal className="mx-auto mt-12 max-w-3xl">
          <div className="card card-sand relative overflow-hidden p-8 sm:p-12">
            <div className="flex flex-col items-start gap-7 sm:flex-row sm:items-center">
              {/* Founder emblem */}
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-sm bg-charcoal text-ember">
                <LeafIcon className="h-9 w-9" />
              </div>

              <div className="space-y-1">
                <p className="heading-sm text-charcoal">
                  Vashisth Enterprises
                </p>
                <p className="caption text-ember">
                  FOUNDER & OWNER · FAM JAM FAMILY RESTAURANT
                </p>
                <p className="caption text-stone">
                  SINCE FEBRUARY 2021
                </p>
              </div>
            </div>

            <blockquote className="mt-7 border-l border-taupe pl-5 body-text text-charcoal sm:text-lg">
              “Our passion is serving food that stays true to its roots — purely vegetarian, honestly prepared, and made for people who appreciate quality.”
            </blockquote>

            <p className="mt-6 body-text text-stone">
              What began as a family kitchen vision in 2021 has grown into one of Dwarka's most-loved pure vegetarian dining destinations. Every recipe, every plate, and every celebration carries that same founding belief: good food brings families together.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
