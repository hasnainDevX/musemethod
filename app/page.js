import AnnouncementBar from "./components/AnnouncementBar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import WhyItMatters from "./components/WhyItMatters";
import Services from "./components/Services";
import Philosophy from "./components/Philosophy";
import Process from "./components/Process";
import Intro from "./components/Intro";
import Testimonials from "./components/Testimonials";
import ServicesMarquee from "./components/ServicesMarquee";
import Faq from "./components/Faq";
import ClosingCta from "./components/ClosingCta";
import Footer from "./components/Footer";
import Preloader from "./components/Preloader";

// Home follows the questions a visitor asks in turn: is this for me (hero,
// client types), what changes for my brand (WhyItMatters), what can you do
// (Services), how does it work (Process), has it worked for brands like mine
// (Testimonials), who will I work with (Intro, the one section about
// Amija), what do you stand for (Philosophy), what else should I know
// (services strip, FAQ), then the closing call to action.

export default function Home() {
  return (
    <>
      <Preloader />
      {/* --nav-h: the pinned bar's height, so the process scene holds below it */}
      <main className="flex min-h-screen flex-col [--nav-h:64px] md:[--nav-h:57px]">
        <AnnouncementBar />
        <Hero />
        <Marquee />
        <WhyItMatters />
        <Services />
        <Process />
        <Testimonials />
        <Intro />
        <Philosophy />
        <ServicesMarquee />
        <Faq />
        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
