import Image from "next/image";
import Reveal from "./Reveal";
import RotatingWord from "./RotatingWord";
import photoBack from "../assets/team/amija-portrait.jpg";
import photoFront from "../assets/team/amija-laptop.jpg";
import limestone from "../assets/textures/limestone.png";
import Button from "./Button";

// "Why it matters", modelled on septembersocialmedia.com (measured at 1366px):
// - the whole section in ONE colour (oxblood on cream); gold only on the swash
// - hairline serif (Newsreader 200): 64px statement, 38px lead, small body
// - a typing word on its own line, tilted photo collage with a scalloped frame,
//   a brush swash bleeding off the right edge, an uppercase paragraph with a
//   bold phrase, and DM-style client messages sliding in from the sides.
// Photos are stand-ins until Amija sends more; all copy is draft.

const words = ["remembered", "chosen", "trusted", "seen"];

const messages = [
  "I haven't opened Instagram on my phone all week and I honestly love it. Thank you for handling everything so beautifully.",
  "We had three new clients walk in this week, and every one of them said they found us on Instagram.",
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
    <section className="relative isolate overflow-hidden bg-white text-deep section-shadow">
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
      <div className="mx-auto max-w-[90rem] px-6 py-24 sm:px-10 md:px-14 md:py-section lg:px-20">
        {/* Statement with the typing word on its own line */}
        <Reveal>
          <h2 className="mx-auto max-w-[15em] text-center font-hairline text-[40px] leading-[1.2] tracking-[-0.01em] md:text-[52px] lg:text-[64px] font-extralight">
            A social media studio for beauty and lifestyle brands who want to be
            <RotatingWord words={words} className="mt-2 block italic" />
          </h2>
        </Reveal>

        <div className="relative mt-12 grid items-center gap-y-16 lg:mt-6 lg:grid-cols-12 lg:gap-x-10">
          {/* Brush swash, bleeding off the right edge of the screen */}
          <Swash id="swash-desktop" className="pointer-events-none absolute right-[calc(50%-50vw)] top-[6%] hidden h-10 w-[38%] text-gold lg:block" />

          {/* Tilted collage: back photo, then the framed photo overlapping it */}
          <Reveal className="relative mx-auto aspect-[6/7] w-full max-w-[30rem] lg:col-span-5 lg:max-w-none">
            <div className="absolute left-0 top-0 aspect-[4/5] w-[56%] -rotate-[5deg] shadow-[0_18px_40px_-20px_rgb(54_32_23/0.45)]">
              <Image
                src={photoBack}
                alt="Amija Wento at work"
                fill
                sizes="(min-width: 1024px) 22vw, 50vw"
                className="object-cover object-top grayscale"
              />
            </div>
            <div className="scallop absolute bottom-0 right-[2%] w-[58%] rotate-[4deg]">
              <div className="relative aspect-[4/5] border-[5px] border-light">
                <Image
                  src={photoFront}
                  alt="Amija Wento with her laptop"
                  fill
                  sizes="(min-width: 1024px) 24vw, 55vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </Reveal>

          {/* Lead + body, all in the one colour */}
          <Reveal delay={150} className="lg:col-span-6 lg:col-start-7 lg:pt-24">
            {/* Mobile/tablet: the swash sits above the lead, bleeding right */}
            <Swash
              id="swash-mobile"
              className="-mr-6 mb-8 ml-auto block h-6 w-[70%] text-gold sm:-mr-10 md:-mr-14 lg:hidden"
            />
            <p className="font-hairline text-[26px] leading-[1.32] md:text-[32px] lg:text-[38px] font-extralight">
              Social media shouldn&rsquo;t feel like something your business
              relies on at the expense of your energy. Done well, it makes a{" "}
              <em className="underline decoration-1 underline-offset-[0.2em]">
                quiet, lasting difference.
              </em>
            </p>
            <div className="mt-8 max-w-[38rem] space-y-5 font-body text-base font-normal leading-[1.8]">
              <p>
                Sometimes that looks like three new clients walking through the
                door in a single week. Other times, it&rsquo;s the relief of not
                opening Instagram for days and knowing everything is handled.
              </p>
              <p className="text-[0.9375rem] uppercase tracking-[0.04em]">
                Here,{" "}
                <strong className="font-semibold">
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
          {messages.map((text, i) => (
            <Reveal
              key={i}
              delay={i * 120}
              className={i === 0 ? "reveal-left" : "reveal-right"}
            >
              <figure className="rounded-md bg-deep p-4 sm:p-5">
                <blockquote className="rounded-2xl bg-light px-6 py-4 font-body text-[1.0625rem] font-normal leading-snug text-dark">
                  {text}
                </blockquote>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyItMatters;
