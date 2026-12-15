import Image from "next/image";
import Button from "./Button";
import Reveal from "./Reveal";
import amberCutout from "../assets/cutouts/amber-bracelet-clip.png";

// "Meet: Social Media Management", laid out like Lunaria's services page
// (measured at 1366px, scaled with the viewport): giant two-line headline, a
// video tucked under its last line (clear of the "g"), a paragraph and button.
// Taken off the homepage on 2026-12-15 because the About section already
// introduces Muse Method. Kept for the services page: not rendered anywhere yet.

const SocialMediaManagement = () => {
  return (
    <section
      aria-labelledby="smm-heading"
      className="bg-light px-6 py-24 text-dark lg:px-[3vw] lg:py-section"
    >
      <Reveal>
        <h2
          id="smm-heading"
          className="font-display text-[52px] font-normal leading-[0.98] tracking-[-0.02em] lg:text-[10.5vw]"
        >
          <em className="italic">Meet:</em> Social Media{" "}
          <br className="hidden lg:block" />
          Management
        </h2>
      </Reveal>

      <div className="relative mt-10 flex flex-col gap-8 lg:mt-[1.75vw] lg:flex-row lg:items-start lg:gap-[8.64vw] lg:pl-[11.7vw]">
        {/* Cut-out from Amija's own product shoot, tucked into the empty end
            of the headline's second line (desktop only) */}
        <Image
          src={amberCutout}
          alt=""
          sizes="14vw"
          className="pointer-events-none absolute top-[-7vw] right-0 hidden w-[14vw] rotate-[8deg] drop-shadow-[0_18px_22px_rgba(54,32,23,0.22)] lg:block"
        />
        <div className="relative aspect-[309/438] w-full max-w-[22rem] overflow-hidden bg-dark lg:w-[22.6vw] lg:max-w-none">
          <video
            src="/videos/amija-logo-laptop.mp4"
            poster="/videos/amija-logo-laptop-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Amija holding a laptop showing the Muse Method logo"
            className="absolute inset-0 size-full object-cover"
          />
        </div>

        <Reveal delay={150} className="lg:mt-[8.4vw] lg:w-[34.3vw]">
          <p className="font-body text-[18px] font-light leading-[1.3] lg:text-[1.657vw]">
            Your Instagram, planned, created and run for you. Strategy and a
            monthly content calendar, three posts a week, stories, captions,
            engagement with your audience and a monthly report with a
            walk-through call, so your feed communicates what your brand
            offers while you run the business. Packages start at $425 a
            month.
          </p>
          <Button href="#inquire" className="mt-8">
            Book a free discovery call
          </Button>
        </Reveal>
      </div>
    </section>
  );
};

export default SocialMediaManagement;
