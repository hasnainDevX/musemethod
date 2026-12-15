import AnnouncementBar from "../components/AnnouncementBar";
import SiteNav from "../components/SiteNav";
import PortfolioHero from "../components/portfolio/PortfolioHero";
import WorkBand from "../components/portfolio/WorkBand";
import FeaturedCase from "../components/portfolio/FeaturedCase";
import MoreProjects from "../components/portfolio/MoreProjects";
import SneakPeeks from "../components/portfolio/SneakPeeks";
import ClientNotes from "../components/portfolio/ClientNotes";
import WorkCta from "../components/portfolio/WorkCta";
import LatestOnTheGram from "../components/services/LatestOnTheGram";
import PortfolioClosing from "../components/portfolio/PortfolioClosing";
import Footer from "../components/Footer";

// Portfolio page. No hero photo, so the nav is the solid white bar (see
// SiteNav). Opens like Willow & White Studio (a drifting photo strip and a
// quiet statement), then sections from Just Psalm's portfolio (word band,
// featured case study, more projects, client notes, closing band) and The
// Frosted Touch's (shoot-day sneak peeks, the boxed call to action, Latest
// On The Gram).

export const metadata = {
  title: "Portfolio | Muse Method",
  description:
    "Selected work from Muse Method: social media strategy, content shoots and management for beauty, fashion and lifestyle brands.",
};

export default function PortfolioPage() {
  return (
    <>
      <AnnouncementBar />
      <SiteNav variant="bar" />
      <main className="flex min-h-screen flex-col">
        <PortfolioHero />
        <WorkBand />
        <FeaturedCase />
        <MoreProjects />
        <SneakPeeks />
        <ClientNotes />
        <WorkCta />
        <LatestOnTheGram />
        <PortfolioClosing />
      </main>
      <Footer />
    </>
  );
}
