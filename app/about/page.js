import AnnouncementBar from "../components/AnnouncementBar";
import SiteNav from "../components/SiteNav";
import AboutIntro from "../components/about/AboutIntro";
import MeetAmija from "../components/about/MeetAmija";
import ContentFunnel from "../components/services/ContentFunnel";
import Process from "../components/Process";
import Philosophy from "../components/Philosophy";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

// About page. No hero photo here, so the nav is the solid white bar (see
// SiteNav). Opens like Occasions by Nicole's about page with "The Strategist
// Behind the CONTENT", then "Hi, I'm Amija" (Aligned Operations Co.'s
// about split), the homepage's process section, "My philosophy" (Soul
// Coast Creative's band; moved here from the homepage), client love and
// the "From scroll to sale" funnel (moved here from Services, 24 Dec 2026).
// Order since 28 Dec 2026: who I am, how I work, why it works (funnel),
// client words, then the philosophy with the call to book, so the page ends
// on an invitation. A photo section sits between each pair of oxblood ones.

export const metadata = {
  title: "About Amija Wento, Social Media Strategist | Muse Method",
  description:
    "I'm Amija Wento, the strategist behind Muse Method: social media management and content for beauty, fashion and lifestyle brands.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <AnnouncementBar />
      <SiteNav variant="bar" />
      {/* --nav-h: the bar's height, so the process scene holds below it */}
      <main className="flex min-h-screen flex-col [--nav-h:64px] md:[--nav-h:57px]">
        <AboutIntro />
        <MeetAmija />
        <Process />
        <ContentFunnel />
        <Testimonials />
        <Philosophy />
      </main>
      <Footer />
    </>
  );
}
