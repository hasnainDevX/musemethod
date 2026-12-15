import Image from "next/image";
import Button from "./Button";
import Reveal from "./Reveal";
import GridLines from "./GridLines";
import beadCutout from "../assets/cutouts/bead-bracelet.png";

// Services on the homepage:
//   1. Three tall photo cards, laid out like Brand & Bloom's service cards
//      (measured at 1366px: 468x810 cards, footage under a flat 20% dark wash,
//      centred white serif headline, serif line and button in the lower half,
//      70px padding), scaled to three across. One per row on phones.
//   2. "Something custom" band.
// The full offer details (packages and prices from Muse Method's Pricing +
// Service Guide and Content Shoot Service Guide) live on the services page.

const cards = [
  {
    title: "Social Media Management",
    line: "Your Instagram, planned, created and run for you.",
    cta: "Let us carry your feed",
    href: "/services#management",
    video: "/videos/card-amija-logo-laptop.mp4",
    poster: "/videos/amija-logo-laptop-poster.jpg",
  },
  {
    title: "Content Creation",
    line: "Carousels, reels, content shoots and UGC, made for your brand.",
    cta: "Bring your brand to life",
    href: "/services#content",
    video: "/videos/card-bts-courtyard-shoot.mp4",
    poster: "/videos/bts-courtyard-shoot-poster.jpg",
  },
  {
    title: "Strategy + Audits",
    line: "A clear plan for your content and brand, starting with an audit.",
    cta: "Start with an audit",
    href: "/services#strategy",
    video: "/videos/card-amija-typing-closeup.mp4",
    poster: "/videos/amija-typing-closeup-poster.jpg",
  },
];

const Services = () => {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative scroll-mt-20 bg-white text-dark section-shadow"
    >
      {/* 1. Service cards (Brand & Bloom layout) */}
      <div className="border-t border-dark px-6 py-24 lg:px-16 lg:py-section">
        <Reveal className="text-center">
          <p className="font-body text-[12px] font-medium uppercase leading-[1.5] tracking-[0.14em]">
            Services
          </p>
          <h2
            id="services-heading"
            className="mt-4 font-display text-[44px] font-normal leading-[1.05] tracking-[-0.02em] lg:text-[60px]"
          >
            Ways to work <em className="italic">together</em>
          </h2>
        </Reveal>

        <ul className="mx-auto mt-14 grid max-w-[1240px] gap-6 lg:mt-20 lg:grid-cols-3 lg:gap-8">
          {cards.map((card, i) => (
            <Reveal
              as="li"
              key={card.title}
              delay={i * 120}
              className="group relative isolate mx-auto flex aspect-[3/4.2] w-full max-w-[480px] flex-col justify-end overflow-hidden px-8 pb-12 text-center text-white lg:aspect-[468/810] lg:max-w-none lg:px-[2.9vw] lg:pb-[4.3vw]"
            >
              {/* Muted looping clip from Amija's own footage (720px copies
                  made for the cards) */}
              <video
                src={card.video}
                poster={card.poster}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden="true"
                className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.2,0.6,0.2,1)] group-focus-within:scale-[1.06] group-hover:scale-[1.06] motion-reduce:transition-none"
              />
              {/* Flat wash as on the reference, plus a soft fade under the
                  text so it reads on any photo */}
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-black/20 bg-linear-to-t from-black/45 via-black/10 via-45% to-transparent transition-colors duration-700 group-focus-within:bg-black/35 group-hover:bg-black/35"
              />
              {/* On hover a cream hairline frame fades in */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 border border-light/70 opacity-0 transition-opacity duration-700 group-focus-within:opacity-100 group-hover:opacity-100 lg:inset-[1.2vw]"
              />
              <h3 className="font-display text-[40px] font-normal leading-[1.05] tracking-[-0.03em] lg:text-[3.2vw]">
                {card.title}
              </h3>
              <p className="mx-auto mt-4 max-w-[19rem] font-hairline text-[20px] font-light leading-[1.36] lg:mt-[1.4vw] lg:text-[1.5vw]">
                {card.line}
              </p>
              <div className="mt-8 lg:mt-[2.6vw]">
                <Button href={card.href} tone="dark">
                  {card.cta}
                </Button>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>

      {/* 2. Custom packages band */}
      <div className="relative isolate overflow-hidden border-t border-dark bg-[color-mix(in_srgb,var(--color-light)_40%,white)] px-6 py-24 text-center text-deep lg:py-36">
        <GridLines />
        {/* Cut-out bracelet bleeding off the right edge (desktop only) */}
        <Image
          src={beadCutout}
          alt=""
          sizes="17vw"
          className="pointer-events-none absolute top-1/2 right-[-1vw] hidden w-[17vw] max-w-[300px] -translate-y-1/2 drop-shadow-[0_14px_18px_rgba(54,32,23,0.18)] lg:block"
        />
        <Reveal>
          <h3 className="mx-auto max-w-[22rem] font-display text-[34px] font-normal leading-[1.043] lg:max-w-none lg:text-[3.1vw]">
            Looking for something a little{" "}
            <br className="hidden lg:block" />
            <em className="italic">custom</em>?
          </h3>
          <p className="mx-auto mt-6 max-w-[36rem] font-body text-[18px] font-light leading-[1.3] lg:mt-[2vw] lg:max-w-[46.6vw] lg:text-[1.657vw]">
            We curate custom packages and monthly retainers for brands that
            need something more tailored to their goals. Ask about them on
            your free discovery call.
          </p>
          <Button href="#inquire" className="mt-10">
            Shape a package around you
          </Button>
        </Reveal>
      </div>
    </section>
  );
};

export default Services;
