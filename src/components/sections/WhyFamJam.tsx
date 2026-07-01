import { WHY_CARDS } from "@/content/site";
import { SectionHeading } from "../shared/SectionHeading";
import { Reveal } from "../shared/Reveal";
import { MotifIcon } from "../shared/Icons";

export function WhyFamJam() {
  return (
    <section id="why" className="relative py-20 lg:py-28">
      <div className="container-px">
        <SectionHeading
          left="WHY FAM JAM"
          title="More Than a Meal — An Experience"
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CARDS.map((card, i) => (
            <Reveal
              key={card.title}
              delay={(i % 3) * 80}
              className="card h-full"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-sm bg-charcoal text-ember">
                <MotifIcon name={card.icon} className="h-7 w-7" />
              </span>
              <h3 className="mt-5 heading-sm text-charcoal">
                {card.title}
              </h3>
              <p className="mt-2 body-text text-stone">
                {card.desc}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
