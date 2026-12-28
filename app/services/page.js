import AnnouncementBar from "../components/AnnouncementBar";
import ServicesHero from "../components/services/ServicesHero";
import ServicesIndex from "../components/services/ServicesIndex";
import WhatWeBring from "../components/services/WhatWeBring";
import ServiceDetails from "../components/services/ServiceDetails";
import ContentStyles from "../components/services/ContentStyles";
import SoundLikeYou from "../components/services/SoundLikeYou";
import Testimonials from "../components/Testimonials";
import SocialMediaManagement from "../components/SocialMediaManagement";
import ServicesCta from "../components/services/ServicesCta";
import Footer from "../components/Footer";
import { ServicesJsonLd } from "../components/JsonLd";

// Services page: The Frosted Touch's hero, offer rows and closing call to
// action, with Just Psalm Agency's package index, "what we bring" list,
// content styles and "sound like you?" notes in between, then client love
// and the "Meet: Social Media Management" band.

export const metadata = {
  title: "Instagram Management, Content and Strategy Services | Muse Method",
  description:
    "Instagram management from $525 a month, plus done-for-you content, shoots, UGC, strategy and audits for beauty, fashion and lifestyle brands.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <ServicesJsonLd />
      <main className="flex min-h-screen flex-col">
        <AnnouncementBar />
        <ServicesHero />
        <ServicesIndex />
        <ServiceDetails />
        <ContentStyles />
        <SoundLikeYou />
        <WhatWeBring />
        <Testimonials />
        <SocialMediaManagement />
        <ServicesCta />
      </main>
      <Footer />
    </>
  );
}
