import { Reveal } from "../shared/Reveal";

export function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-charcoal">
      {/* Dark background with subtle warm gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal to-obsidian" />
      
      {/* Decorative image placeholder (full-bleed) */}
      <div 
        className="absolute inset-0 opacity-30 bg-cover bg-center"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop')"
        }}
      />
      
      <div className="container-px relative z-10 text-center">
        <Reveal>
          {/* Flanking overline labels */}
          <div className="flex items-center justify-between max-w-4xl mx-auto mb-6">
            <span className="overline">SINCE 2021</span>
            <span className="overline">DWARKA, DELHI</span>
          </div>
          
          {/* Display headline (DESIGN.md: TT Ramillas Variable, 115px, 0.8 line-height, -0.04em tracking) */}
          <h1 className="display text-smoke text-[4rem] sm:text-[6rem] lg:text-[7.2rem]">
            FAM JAM
          </h1>
          <h2 className="heading-lg text-warm-sand mt-4 text-[2rem] sm:text-[3rem] lg:text-[3.6rem]">
            Family Restaurant
          </h2>
          
          {/* Subtitle (body text on dark) */}
          <p className="body-text body-text-on-dark mx-auto mt-8 text-center">
            100% Pure Vegetarian Dining — Where every meal feels like a family celebration.
          </p>
        </Reveal>
      </div>

      {/* Bottom fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-warm-sand to-transparent" />
    </section>
  );
}
