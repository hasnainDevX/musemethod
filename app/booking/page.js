import AnnouncementBar from "../components/AnnouncementBar";
import SiteNav from "../components/SiteNav";
import BookingForm from "../components/booking/BookingForm";
import LatestOnTheGram from "../components/services/LatestOnTheGram";
import Footer from "../components/Footer";

// Inquiry page, laid out like LNC Studio's contact page: the nav bar, then
// one section with a tall picture on the left, the form on the right and
// "Let's work together" drifting behind the picture, then the latest
// Instagram posts. Every "Inquire" link and booking button on the site leads
// here. (The earlier full-screen hero and strip are kept in BookingHero.jsx
// and BookingStrip.jsx, unused.)

export const metadata = {
  title: "Book a Free Discovery Call | Muse Method",
  description:
    "Book a free discovery call with Muse Method: social media management and content for beauty, fashion and lifestyle brands.",
  alternates: { canonical: "/booking" },
};

export default function BookingPage() {
  return (
    <>
      <main className="flex min-h-screen flex-col">
        <AnnouncementBar />
        <SiteNav variant="bar" />
        <BookingForm />
        <LatestOnTheGram />
      </main>
      <Footer />
    </>
  );
}
