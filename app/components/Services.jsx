import Button from "./Button";
import Reveal from "./Reveal";
import GridLines from "./GridLines";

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
    cta: "Let me carry your feed",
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
      className="relative scroll-mt-20 border-t border-black bg-white text-black"
    >
      {/* 1. Service cards (Brand & Bloom layout) */}
      <div className="border-t border-dark px-6 section-y lg:px-16">
        <Reveal className="text-center">
          <h2
            id="services-heading"
            className="type-h2"
          >
            Ways to work together
          </h2>
        </Reveal>

        <ul className="mx-auto mt-14 grid max-w-[1240px] gap-6 lg:mt-20 lg:grid-cols-3 lg:gap-8">
          {cards.map((card, i) => (
            <Reveal
              as="li"
              key={card.title}
              delay={i * 120}
              className="group relative isolate mx-auto flex aspect-[3/4.2] w-full max-w-[480px] flex-col justify-end overflow-hidden px-10 pb-16 text-center text-white lg:aspect-[468/810] lg:max-w-none lg:px-[2.9vw] lg:pb-[4.3vw]"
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
                className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-[1400ms] ease-brand group-focus-within:scale-[1.06] group-hover:scale-[1.06] motion-reduce:transition-none"
              />
              {/* Flat wash as on the reference, plus a soft fade under the
                  text so it reads on any photo */}
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-black/20 bg-linear-to-t from-black/70 via-black/15 via-45% to-transparent transition-colors duration-700 group-focus-within:bg-black/35 group-hover:bg-black/35"
              />
              {/* On hover a cream hairline frame fades in */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 border border-light/70 opacity-0 transition-opacity duration-700 group-focus-within:opacity-100 group-hover:opacity-100 lg:inset-[1.2vw]"
              />
              <h3 className="type-h3">
                {card.title}
              </h3>
              <p className="mx-auto mt-5 max-w-[19rem] type-body lg:mt-[1.6vw]">
                {card.line}
              </p>
              <div className="mt-10 lg:mt-[3vw]">
                <Button href={card.href} tone="dark">
                  {card.cta}
                </Button>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>

      {/* 2. Custom packages band: a split. The heading on the left at
          display size, the words and button beside it (bracelet removed,
          24 Dec 2026). */}
      <div className="relative isolate overflow-hidden border-t border-black bg-white px-6 section-y text-black lg:px-16">
        <GridLines />
        <div className="relative mx-auto grid max-w-[1180px] items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:gap-x-24">
          <h3 className="max-w-[12ch] type-display">
            Looking for something a little custom?
          </h3>
          <div>
            <p className="type-body">
              I curate custom packages and monthly retainers for brands that
              need something more tailored to their goals. Ask about them on
              your free discovery call.
            </p>
            <Button href="/booking" className="mt-10">
              Shape a package around you
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
