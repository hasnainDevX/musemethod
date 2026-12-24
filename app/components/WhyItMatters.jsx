import Reveal from "./Reveal";
import RotatingWord from "./RotatingWord";
import Button from "./Button";

// "Why it matters", modelled on septembersocialmedia.com (measured at 1366px):
// - the whole section in ONE colour (oxblood on cream); gold only on the swash
// - Bodoni Moda (type-h2 / type-h3): statement and lead; Montserrat body
// - a typing word on its own line, then words only: the lead on the left,
//   the detail with a bold phrase and the button on the right, a brush swash
//   bleeding off the right edge, and two client quotes side by side as
//   pull quotes with a gold brush under the key phrase (24 Dec 2026). No photos: Amija appears further down, in "Hi, I'm
//   Amija", so this section stays about the visitor's brand.
// All copy is draft.

const words = ["remembered", "chosen", "trusted", "seen"];

// Real client words, sent by Amija on 18 Dec 2026, trimmed to whole
// sentences (Mildred's second one drops its opening clause). Each page uses
// different sentences, so no line repeats where two sections meet.
const messages = [
  {
    before: "I appreciated her creativity, ",
    mark: "fresh perspective",
    after: ", and the thought she put into developing my personal brand and content strategy.",
    name: "Mildred Estrada",
  },
  {
    before: "She made the process feel ",
    mark: "effortless",
    after: ", and I couldn’t be happier with how everything turned out.",
    name: "Niya’s Takeout",
  },
];

// Gold brush stroke with ragged edges (turbulence displacement)
const Swash = ({ id, className }) => (
  <svg
    viewBox="0 0 600 64"
    preserveAspectRatio="none"
    aria-hidden="true"
    className={className}
  >
    <filter id={id}>
      <feTurbulence type="fractalNoise" baseFrequency="0.035 0.4" numOctaves="2" seed="4" />
      <feDisplacementMap in="SourceGraphic" scale="7" />
    </filter>
    <path
      filter={`url(#${id})`}
      fill="currentColor"
      d="M6 38 C 70 22, 140 20, 214 30 S 352 44, 428 30 S 548 12, 612 18 L 612 32 C 560 28, 500 38, 432 44 S 300 56, 218 46 S 86 34, 10 44 Z"
    />
  </svg>
);

const WhyItMatters = () => {
  return (
    <section className="relative isolate overflow-hidden bg-white text-black">
      {/* Plain white ground (his ask, 24 Dec 2026; the limestone texture was removed) */}
      <div className="mx-auto max-w-[90rem] px-6 section-y sm:px-10 md:px-14 lg:px-20">
        {/* Statement with the typing word on its own line */}
        <Reveal>
          <h2 className="mx-auto max-w-[15em] text-center type-h2">
            A social media studio for beauty and lifestyle brands who want to be
            <RotatingWord words={words} className="mt-2 block" />
          </h2>
        </Reveal>

        {/* The lead on the left, the detail and button on the right */}
        <div className="relative mt-14 grid gap-y-8 lg:mt-20 lg:grid-cols-12 lg:gap-x-10">
          {/* Brush swash, bleeding off the right edge of the screen */}
          <Swash id="swash-desktop" className="pointer-events-none absolute right-[calc(50%-50vw)] top-0 hidden h-10 w-[38%] text-gold lg:block" />

          <Reveal className="lg:col-span-6 lg:pt-20">
            {/* Mobile/tablet: the swash sits above the lead, bleeding right */}
            <Swash
              id="swash-mobile"
              className="-mr-6 mb-8 ml-auto block h-6 w-[70%] text-gold sm:-mr-10 md:-mr-14 lg:hidden"
            />
            <p className="text-xl">
              Social media shouldn&rsquo;t feel like something your business
              relies on at the expense of your energy. Done well, it makes a{" "}
              <em className="not-italic underline decoration-1 underline-offset-[0.2em]">
                lasting difference.
              </em>
            </p>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-5 lg:col-start-8 lg:pt-20">
            <div className="max-w-[34rem] space-y-6 type-body">
              <p>
                Sometimes that looks like three new clients walking through the
                door in a single week. Other times, it&rsquo;s the relief of not
                opening Instagram for days and knowing everything is handled.
              </p>
              <p>
                Here,{" "}
                <strong className="font-medium text-black">
                  content is built with intention, rooted in strategy and
                  values,
                </strong>{" "}
                and grounded in knowing your audience, so
                showing up feels easier and true to your brand.
              </p>
            </div>
            <Button href="/services" className="mt-10">
              See what&apos;s possible
            </Button>
          </Reveal>
        </div>

        {/* Client words: two pull quotes side by side, no cards, one black
            hairline between them, the key phrase marked with the section's
            gold brush stroke. Compact, so the section ends calmly. */}
        <div className="mx-auto mt-20 grid max-w-[1100px] border-t border-black md:mt-24 md:grid-cols-2">
          {messages.map((message, i) => (
            <figure
              key={message.name}
              className={`pt-12 md:pt-14 ${i === 0 ? "md:pr-14" : "mt-12 border-t border-black md:mt-0 md:border-t-0 md:border-l md:pl-14"}`}
            >
              <blockquote className="font-display text-[21px] leading-[1.45] font-medium text-black lg:text-[23px]">
                &ldquo;{message.before}
                <span className="relative inline-block whitespace-nowrap">
                  <Swash
                    id={`swash-quote-${i}`}
                    className="pointer-events-none absolute -bottom-[0.35em] left-[-4%] -z-10 h-[0.55em] w-[108%] text-gold/70"
                  />
                  {message.mark}
                </span>
                {message.after}&rdquo;
              </blockquote>
              <figcaption className="mt-6 type-label text-black">
                {message.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyItMatters;
