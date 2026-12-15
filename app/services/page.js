import AnnouncementBar from "../components/AnnouncementBar";
import ServicesHero from "../components/services/ServicesHero";
import ServiceDetails from "../components/services/ServiceDetails";
import Testimonials from "../components/Testimonials";
import LatestOnTheGram from "../components/services/LatestOnTheGram";
import ServicesCta from "../components/services/ServicesCta";
import Footer from "../components/Footer";

// Services page, in the order of The Frosted Touch's services page: hero,
// one row per offer, client love, latest posts, closing call to action.

export const metadata = {
  title: "Services | Muse Method",
  description:
    "Social media management, done-for-you content, content shoots, strategy and audits for beauty, fashion and lifestyle brands.",
};

export default function ServicesPage() {
  return (
    <>
      <main className="flex min-h-screen flex-col">
        <AnnouncementBar />
        <ServicesHero />
        <ServiceDetails />
        <Testimonials />
        <LatestOnTheGram />
        <ServicesCta />
      </main>
      <Footer />
    </>
  );
}
