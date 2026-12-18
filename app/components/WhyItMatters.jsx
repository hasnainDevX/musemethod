import Image from "next/image";
import Reveal from "./Reveal";
import RotatingWord from "./RotatingWord";
import limestone from "../assets/textures/limestone.png";
import Button from "./Button";

// "Why it matters", modelled on septembersocialmedia.com (measured at 1366px):
// - the whole section in ONE colour (oxblood on cream); gold only on the swash
// - Bodoni Moda (type-h2 / type-h3): statement and lead; Montserrat body
// - a typing word on its own line, then words only: the lead on the left,
//   the detail with a bold phrase and the button on the right, a brush swash
//   bleeding off the right edge, and two client quotes on cream cards sliding
//   in from the sides. No photos: Amija appears further down, in "Hi, I'm
//   Amija", so this section stays about the visitor's brand.
// All copy is draft.

const words = ["remembered", "chosen", "trusted", "seen"];

// Real client words, sent by Amija on 18 Dec 2026, trimmed to whole
// sentences (Mildred's second one drops its opening clause). Each page uses
// different sentences, so no line repeats where two sections meet.
const messages = [
  {
    text: "I appreciated her creativity, fresh perspective, and the thought she put into developing my personal brand and content strategy.",
    name: "Mildred Estrada",
  },
  {
    text: "She made the process feel effortless, and I couldn’t be happier with how everything turned out.",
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
    <section className="relative isolate overflow-hidden bg-white text-deep">
      {/* Background: limestone texture under a cream overlay (the overlay's
          opacity sets how much texture shows) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <Image
          src={limestone}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-white/70" />
      </div>
      <div className="mx-auto max-w-[90rem] px-6 section-y sm:px-10 md:px-14 lg:px-20">
        {/* Statement with the typing word on its own line */}
        <Reveal>
          <h2 className="mx-auto max-w-[15em] text-center type-h2">
            A social media studio for beauty and lifestyle brands who want to be
            <RotatingWord words={words} className="mt-2 block italic" />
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
            <p className="type-h3 leading-[1.35]">
              Social media shouldn&rsquo;t feel like something your business
              relies on at the expense of your energy. Done well, it makes a{" "}
              <em className="underline decoration-1 underline-offset-[0.2em]">
                quiet, lasting difference.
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
                <strong className="font-medium text-deep">
                  content is built with intention, rooted in strategy and
                  values,
                </strong>{" "}
                and grounded in a real understanding of your audience, so
                showing up feels easier and true to your brand.
              </p>
            </div>
            <Button href="/services" className="mt-10">
              See what&apos;s possible
            </Button>
          </Reveal>
        </div>

        {/* Client messages, DM style, sliding in from each side */}
        <div className="mt-20 grid gap-8 md:mt-28 md:grid-cols-2 md:gap-x-[8%] lg:px-[6%]">
          {messages.map((message, i) => (
            <Reveal
              key={i}
              delay={i * 120}
              className={i === 0 ? "reveal-left" : "reveal-right"}
            >
              <figure className="relative flex h-full flex-col items-center justify-center border border-dark bg-light px-10 py-14 text-center sm:px-14 lg:py-16">
                <span aria-hidden="true" className="pointer-events-none absolute inset-[10px] border border-gold/60" />
                <blockquote className="relative type-quote text-dark">
                  {message.text}
                </blockquote>
                <figcaption className="relative mt-6 type-label text-dark">
                  {message.name}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyItMatters;
