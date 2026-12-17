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

export default function Home() {
  return (
    <>
      <Preloader />
      <main className="flex min-h-screen flex-col">
        <AnnouncementBar />
        <Hero />
        <Marquee />
        <WhyItMatters />
        <Services />
        <Process tone="deep" />
        <Philosophy />
        <Intro />
        <Testimonials />
        <ServicesMarquee />
        <Faq />
        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
