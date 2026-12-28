import AnnouncementBar from "./components/AnnouncementBar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import WhyItMatters from "./components/WhyItMatters";
import Services from "./components/Services";
import Process from "./components/Process";
import Intro from "./components/Intro";
import HomeTestimonials from "./components/HomeTestimonials";
import ServicesMarquee from "./components/ServicesMarquee";
import Faq from "./components/Faq";
import ClosingCta from "./components/ClosingCta";
import Footer from "./components/Footer";
import Preloader from "./components/Preloader";
import { FaqJsonLd } from "./components/JsonLd";

export const metadata = {
  title: "Social Media Management for Beauty and Fashion Brands | Muse Method",
  description:
    "I'm Amija Wento. I plan, create and run Instagram for beauty, fashion and lifestyle brands, so your feed looks like your brand and brings in clients.",
  alternates: { canonical: "/" },
};

// Home follows the questions a visitor asks in turn: is this for me (hero,
// client types), what changes for my brand (WhyItMatters), what can you do
// (Services), how does it work (Process), has it worked for brands like mine
// (HomeTestimonials), who will I work with (Intro, the one section about
// Amija), what else should I know (services strip, FAQ), then the closing
// call to action. Her philosophy lives on the About page.

export default function Home() {
  return (
    <>
      <FaqJsonLd />
      <Preloader />
      {/* --nav-h: the pinned bar's height, so the process scene holds below it */}
      <main className="flex min-h-screen flex-col [--nav-h:64px] md:[--nav-h:57px]">
        <AnnouncementBar />
        <Hero />
        <Marquee />
        <WhyItMatters />
        <Services />
        <Process />
        <HomeTestimonials />
        <Intro />
        <ServicesMarquee />
        <Faq />
        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
