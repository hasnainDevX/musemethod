import AnnouncementBar from "../components/AnnouncementBar";
import SiteNav from "../components/SiteNav";
import ContentPlanner from "../components/plan/ContentPlanner";
import Footer from "../components/Footer";

// The free content plan: pick a business, a goal and how often to post,
// and get four weeks of post ideas built on the content funnel. Kept as a
// calendar file, a PDF or a story card. No hero photo, so the nav is the
// solid white bar.

export const metadata = {
  title: "Free Four-Week Instagram Content Plan | Muse Method",
  description:
    "A free four-week Instagram content plan for beauty, fashion and lifestyle businesses. Add it to your calendar, save it as a PDF or share it as a story.",
  alternates: { canonical: "/plan" },
};

export default function PlanPage() {
  return (
    <>
      <AnnouncementBar />
      <SiteNav variant="bar" />
      <main className="flex min-h-screen flex-col">
        <ContentPlanner />
      </main>
      <Footer />
    </>
  );
}
