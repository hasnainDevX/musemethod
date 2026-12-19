import AnnouncementBar from "../components/AnnouncementBar";
import ServicesHero from "../components/services/ServicesHero";
import ServicesIndex from "../components/services/ServicesIndex";
import WhatWeBring from "../components/services/WhatWeBring";
import ServiceDetails from "../components/services/ServiceDetails";
import ContentFunnel from "../components/services/ContentFunnel";
import ContentStyles from "../components/services/ContentStyles";
import SoundLikeYou from "../components/services/SoundLikeYou";
import Testimonials from "../components/Testimonials";
import SocialMediaManagement from "../components/SocialMediaManagement";
import ServicesCta from "../components/services/ServicesCta";
import Footer from "../components/Footer";

// Services page: The Frosted Touch's hero, offer rows and closing call to
// action, with Just Psalm Agency's package index, "what we bring" list,
// content styles and "sound like you?" notes in between, then client love
// and the "Meet: Social Media Management" band.

export const metadata = {
  title: "Services | Muse Method",
  description:
    "Social media management, done-for-you content, content shoots, strategy and audits for beauty, fashion and lifestyle brands.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <main className="flex min-h-screen flex-col">
        <AnnouncementBar />
        <ServicesHero />
        <ServicesIndex />
        <WhatWeBring />
        <ServiceDetails />
        <ContentFunnel />
        <ContentStyles />
        <SoundLikeYou />
        <Testimonials />
        <SocialMediaManagement />
        <ServicesCta />
      </main>
      <Footer />
    </>
  );
}
