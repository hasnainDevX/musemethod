import AnnouncementBar from "../components/AnnouncementBar";
import BookingHero from "../components/booking/BookingHero";
import BookingStrip from "../components/booking/BookingStrip";
import BookingForm from "../components/booking/BookingForm";
import LatestOnTheGram from "../components/services/LatestOnTheGram";
import Footer from "../components/Footer";

// Booking page, laid out like Lashed by Tash's booking page: a full-screen
// hero with a turning ring of words, a thin strip of small caps, the form in
// a cream card over a full-bleed video, then the latest Instagram posts.
// Every "Inquire" link and booking button on the site leads here.

export const metadata = {
  title: "Book a Discovery Call | Muse Method",
  description:
    "Book a free discovery call with Muse Method: social media management and content for beauty, fashion and lifestyle brands.",
};

export default function BookingPage() {
  return (
    <>
      <main className="flex min-h-screen flex-col">
        <AnnouncementBar />
        <BookingHero />
        <BookingStrip />
        <BookingForm />
        <LatestOnTheGram />
      </main>
      <Footer />
    </>
  );
}
