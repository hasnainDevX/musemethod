import AnnouncementBar from "../components/AnnouncementBar";
import SiteNav from "../components/SiteNav";
import PortfolioHero from "../components/portfolio/PortfolioHero";
import PortfolioProjects from "../components/portfolio/PortfolioProjects";
import SneakPeeks from "../components/portfolio/SneakPeeks";
import IndustryFeeds from "../components/portfolio/IndustryFeeds";
import OnSet from "../components/portfolio/OnSet";
import ClientSpotlight from "../components/portfolio/ClientSpotlight";
import ClientNotes from "../components/portfolio/ClientNotes";
import LatestOnTheGram from "../components/services/LatestOnTheGram";
import PortfolioClosing from "../components/portfolio/PortfolioClosing";
import Footer from "../components/Footer";

// Portfolio page. No hero photo, so the nav is the solid white bar (see
// SiteNav). Opens like Willow & White Studio (a drifting photo strip and a
// quiet statement), then Clover Event Design's project list with its pinned
// photo, The Frosted Touch's shoot-day sneak peeks, the industry feeds, a
// set to photograph through a viewfinder (OnSet), NC Create's client quote
// with their work scattered round it, The Vogue Veil's client notes
// scrolling over a still photo, The Frosted Touch's boxed call to
// action and Latest On The Gram, and Clover's rounded photo panel to close.

export const metadata = {
  title: "Portfolio | Muse Method",
  description:
    "Selected work from Muse Method: social media strategy, content shoots and management for beauty, fashion and lifestyle brands.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <AnnouncementBar />
      <SiteNav variant="bar" />
      {/* --nav-h: the bar's height, so pinned photos hold below it */}
      <main className="flex min-h-screen flex-col [--nav-h:64px] md:[--nav-h:57px]">
        <PortfolioHero />
        <PortfolioProjects />
        <SneakPeeks />
        <IndustryFeeds />
        <OnSet />
        <ClientSpotlight />
        <ClientNotes />
        <LatestOnTheGram />
        <PortfolioClosing />
      </main>
      <Footer />
    </>
  );
}
