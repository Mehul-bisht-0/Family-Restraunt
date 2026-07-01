import { TESTIMONIALS, RATING_SUMMARY } from "@/content/site";
import { SectionHeading } from "../shared/SectionHeading";
import { Reveal } from "../shared/Reveal";
import { StarRating } from "../shared/StarRating";

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-20 lg:py-28">
      <div className="container-px">
        {/* Section header: Headline left, Google rating right (DESIGN.md) */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <SectionHeading
            left="GUEST LOVE"
            title="What Families Are Saying"
          />
          
          {/* Google rating widget (DESIGN.md) */}
          <Reveal className="flex items-end">
            <div className="card flex flex-col gap-2">
              <div className="flex items-center gap-2 mb-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-ember">★</span>
                ))}
              </div>
              <div className="flex items-baseline gap-2">
                <span className="heading text-charcoal text-[2.6rem]">4.4</span>
                <span className="caption text-stone">/5</span>
              </div>
              <p className="caption text-charcoal">EXCELLENT · BASED ON 331+ REVIEWS</p>
            </div>
          </Reveal>
        </div>

        {/* Review cards (DESIGN.md: light cream surface on sand canvas, 3px radius, 20px padding */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.author} delay={i * 90}>
              <div className="card flex h-full flex-col gap-4">
                {/* Stars (top right source label */}
                <div className="flex justify-between items-start">
                  <div className="flex gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <span key={i} className="text-ember">★</span>
                    ))}
                  </div>
                  <span className="caption text-stone">{t.source.toUpperCase()}</span>
                </div>
                
                {/* Quote */}
                <p className="body-text text-charcoal">{t.quote}</p>
                
                {/* Author */}
                <p className="caption text-charcoal font-semibold">{t.author}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
