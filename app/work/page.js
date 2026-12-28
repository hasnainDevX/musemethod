import AnnouncementBar from "../components/AnnouncementBar";
import SiteNav from "../components/SiteNav";
import WorkHero from "../components/work/WorkHero";
import WorkProjects from "../components/work/WorkProjects";
import PlanToFeed from "../components/work/PlanToFeed";
import SneakPeeks from "../components/work/SneakPeeks";
import IndustryFeeds from "../components/work/IndustryFeeds";
import OnSet from "../components/work/OnSet";
import ClientSpotlight from "../components/work/ClientSpotlight";
import ClientNotes from "../components/work/ClientNotes";
import LatestOnTheGram from "../components/services/LatestOnTheGram";
import WorkClosing from "../components/work/WorkClosing";
import Footer from "../components/Footer";

// Work page. No hero photo, so the nav is the solid white bar (see
// SiteNav). Opens like Willow & White Studio (a drifting photo strip and a
// quiet statement), then Clover Event Design's project list with its pinned
// photo, a plan dragged across to the feed it became, the industry feeds,
// The Frosted Touch's shoot-day sneak peeks, a
// set to photograph through a viewfinder (OnSet), NC Create's client quote
// with their work scattered round it, The Vogue Veil's client notes
// scrolling over a still photo, The Frosted Touch's boxed call to
// action and Latest On The Gram, and Clover's rounded photo panel to close.

export const metadata = {
  title: "Work: Instagram Feeds, Shoots and UGC | Muse Method",
  description:
    "Selected work from Muse Method: social media strategy, content shoots and management for beauty, fashion and lifestyle brands.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <AnnouncementBar />
      <SiteNav variant="bar" />
      {/* --nav-h: the bar's height, so pinned photos hold below it */}
      <main className="flex min-h-screen flex-col [--nav-h:64px] md:[--nav-h:57px]">
        <WorkHero />
        <WorkProjects />
        <PlanToFeed />
        <IndustryFeeds />
        <SneakPeeks />
        <OnSet />
        <ClientSpotlight />
        <ClientNotes />
        <LatestOnTheGram />
        <WorkClosing />
      </main>
      <Footer />
    </>
  );
}
