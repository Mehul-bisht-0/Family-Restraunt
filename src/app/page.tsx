import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Founder } from "@/components/sections/Founder";
import { Menu } from "@/components/sections/Menu";
import { WhyFamJam } from "@/components/sections/WhyFamJam";
import { Events } from "@/components/sections/Events";
import { Testimonials } from "@/components/sections/Testimonials";
import { Gallery } from "@/components/sections/Gallery";
import { Contact } from "@/components/sections/Contact";
import { Analytics } from "@/components/shared/Analytics";

export default function Home() {
  return (
    <>
      <Analytics />
      <SiteHeader />
      <main id="main" className="flex-1">
        <Hero />
        <About />
        <Founder />
        <Menu />
        <WhyFamJam />
        <Events />
        <Testimonials />
        <Gallery />
        <Contact />
      </main>
      <SiteFooter />
      <FloatingActions />
    </>
  );
}
