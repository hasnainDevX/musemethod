import Image from "next/image";
import Link from "next/link";
import Button from "./Button";
import Reveal from "./Reveal";
import amberCutout from "../assets/cutouts/amber-bracelet-clip.png";
import beadCutout from "../assets/cutouts/bead-bracelet.png";
import necklacePouch from "../assets/work/necklace-pouch.jpg";
import creatorKit from "../assets/work/creator-kit-flatlay.jpg";

// Services:
//   1. "Meet:" block, laid out like Lunaria's services page (measured at
//      1366px, scaled with the viewport): giant two-line headline, a video
//      tucked up under its last line, a paragraph and button to the right.
//   2. Services list, laid out like Occasions by Nicole (measured at 1366px):
//      a giant rotated "Services" in a pale tint on the left, a 433px column of
//      uppercase serif titles, two short paragraphs and a link, hairline rules
//      between, and a full-height photo column on the right that crossfades.
//   3. "Something custom" band.
// Copy comes from Muse Method's Pricing + Service Guide and Content Shoot
// Service Guide (Canva).

const offers = [
  {
    title: "Done-For-You Content",
    body: [
      "Carousels and reels created for your brand, captions included, ready to post. Starter is 12 carousels and 6 reels; Growth doubles it to 24 carousels and 12 reels.",
      "For brands that want polished content without handing over the whole account. Done-for-you packages start at $225.",
    ],
    link: "Ask about done-for-you content",
  },
  {
    title: "Content + Brand Strategy",
    body: [
      "Content strategy maps your pillars, platform plan, feed mockup and a 30-day calendar. Brand strategy covers positioning, audience profiles, a voice and tone guide and a 4-week roadmap.",
      "Both finish with a live walk-through call. Content strategy starts at $250 and brand strategy at $300.",
    ],
    link: "Plan your strategy",
  },
  {
    title: "Content Shoots + UGC",
    body: [
      "Content Studio is a one-hour shoot with 10 edited photos and 15 organic photo and video clips. Content Muse is two hours, with 15 edited photos, 20 clips and extended usage rights.",
      "Both include a pre-shoot planning call. Prefer creator-style content? UGC videos start at $125 and photos at $75.",
    ],
    link: "Book a content shoot",
  },
  {
    title: "Audits + Consulting Calls",
    body: [
      "An Instagram audit delivered within 24 to 48 hours, as a live Loom presentation with strategic recommendations and your next steps.",
      "Or book an ask-me-anything consulting call of up to 45 minutes. Audits are around $75 and calls around $55.",
    ],
    link: "Book an audit",
  },
];

// One real photo per offer, crossfading on a 24s loop (6s each)
const photos = [
  { src: necklacePouch },
  { src: "/videos/amija-typing-closeup-poster.jpg" },
  { src: "/videos/bts-courtyard-shoot-poster.jpg" },
  { src: creatorKit },
];
const FADE_STEP = 6; // seconds per photo; matches --animate-crossfade (24s)

const Services = () => {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-20 bg-light text-dark"
    >
      {/* 1. Meet */}
      <div className="px-6 py-24 lg:px-[3vw] lg:py-section">
        <Reveal>
          <h2
            id="services-heading"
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
      </div>

      {/* 2. Services list (Occasions by Nicole layout) */}
      <div className="relative overflow-clip border-t border-dark bg-white lg:flex">
        {/* Giant pale word, reading bottom to top, centred down the section */}
        <h3 className="px-6 pt-20 font-display text-[14vw] font-normal uppercase leading-none text-dark/10 lg:absolute lg:top-1/2 lg:left-[1.1vw] lg:-translate-y-1/2 lg:rotate-180 lg:p-0 lg:text-[17.6vw] lg:leading-[0.8] lg:[writing-mode:vertical-rl]">
          Services
        </h3>

        <div className="relative px-6 pt-10 pb-20 lg:flex-1 lg:pt-[7.7vw] lg:pr-0 lg:pb-[9.6vw] lg:pl-[25.8vw]">
          <ul className="lg:w-[31.7vw]">
            {offers.map((offer) => (
              <li
                key={offer.title}
                className="border-t border-dark py-14 first:border-t-0 first:pt-0 last:pb-0 lg:py-[4.1vw]"
              >
                <Reveal>
                  <h4 className="font-display text-[34px] font-normal uppercase leading-none tracking-[-0.03em] lg:text-[3.3vw]">
                    {offer.title}
                  </h4>
                  <div className="mt-5 max-w-[410px] space-y-6 font-body text-[16px] font-normal leading-[1.5] text-dark lg:mt-[1.54vw] lg:max-w-[30vw]">
                    {offer.body.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>
                  <Link
                    href="#inquire"
                    className="mt-6 inline-flex items-center gap-2 font-body text-[12px] font-medium uppercase leading-[1.5] tracking-[0.14em] text-dark transition-colors duration-300 hover:text-deep motion-reduce:transition-none"
                  >
                    {offer.link}
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        {/* Photo column: full height, the photos stick to the viewport while
            the list scrolls past */}
        <div aria-hidden="true" className="relative aspect-[4/5] w-full lg:aspect-auto lg:w-[37.1vw] lg:shrink-0">
          <div className="relative size-full lg:sticky lg:top-0 lg:h-svh">
            {photos.map((photo, i) => (
              <Image
                key={i}
                src={photo.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 37vw, 100vw"
                style={{ animationDelay: `${i === 0 ? 0 : (i - photos.length) * FADE_STEP}s` }}
                className={`animate-crossfade object-cover motion-reduce:animate-none ${i === 0 ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* 3. Custom packages band */}
      <div className="relative overflow-hidden border-t border-dark bg-gold/15 px-6 py-24 text-center text-deep lg:py-36">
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
        </Reveal>
      </div>
    </section>
  );
};

export default Services;
