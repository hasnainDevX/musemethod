import AnnouncementBar from "./components/AnnouncementBar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import WhyItMatters from "./components/WhyItMatters";
import Services from "./components/Services";
import Philosophy from "./components/Philosophy";
import Process from "./components/Process";
import FeaturedWork from "./components/FeaturedWork";
import Intro from "./components/Intro";
import PinBehind from "./components/PinBehind";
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
        <Process />
        <Philosophy />
        {/* About slides up over Featured Work, which holds still */}
        <div>
          <PinBehind>
            <FeaturedWork />
          </PinBehind>
          <Intro />
        </div>
        <Testimonials />
        <ServicesMarquee />
        <Faq />
        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
