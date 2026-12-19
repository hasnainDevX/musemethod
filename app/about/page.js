import AnnouncementBar from "../components/AnnouncementBar";
import SiteNav from "../components/SiteNav";
import AboutIntro from "../components/about/AboutIntro";
import MeetAmija from "../components/about/MeetAmija";
import Process from "../components/Process";
import Philosophy from "../components/Philosophy";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

// About page. No hero photo here, so the nav is the solid white bar (see
// SiteNav). Opens like Occasions by Nicole's about page with "The Strategist
// Behind the CONTENT", then "Hi, I'm Amija" (Aligned Operations Co.'s
// about split), the homepage's process section, "My philosophy" (Soul
// Coast Creative's band; moved here from the homepage) and client love.
// The Process sits between the two oxblood sections so they don't merge.

export const metadata = {
  title: "About | Muse Method",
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
        <Philosophy />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
