import Image from "next/image";
import Button from "./Button";
import Reveal from "./Reveal";
import GridLines from "./GridLines";
import portrait from "../assets/team/amija-laptop.jpg";

// About, built from three references:
//   - Lunaria: the oxblood marquee band across the top, the bold closing line
//     and the rule along the bottom.
//   - Soul Coast "Meet Camille" (measured at 1366px): a 429 x 582 portrait,
//     a tilted two-strip film roll over its bottom corner, then a 508px text
//     column (italic "Meet" line, serif heading, 14px body, button).
//   - Just Psalm: a hand-drawn underline under one key phrase.
// The film frames are tiny looping clips of Amija at work.

const BAND = "Meet the founder behind Muse Method";

// Two strips of two frames each: [left, lower] and [right, higher]
const strips = [
  ["amija-typing-closeup", "amija-desk-working"],
  ["creator-kit-flatlay", "amija-workspace-walk"],
];

const FilmFrame = ({ name }) => (
  <div className="relative aspect-[118/124] overflow-hidden bg-dark">
    <video
      src={`/videos/film-${name}.mp4`}
      poster={`/videos/film-${name}.jpg`}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      className="absolute inset-0 size-full object-cover"
    />
  </div>
);

// Black film strip with sprocket dots down both edges
const Strip = ({ names, className }) => (
  <div
    className={`absolute rotate-[6deg] bg-black px-[9px] py-[10px] shadow-[0_12px_24px_rgba(0,0,0,0.18)] ${className}`}
  >
    <span className="absolute inset-y-[6px] left-[2px] w-[5px] bg-[radial-gradient(circle,rgba(242,237,224,0.55)_1px,transparent_1.6px)] bg-[length:5px_9px]" />
    <span className="absolute inset-y-[6px] right-[2px] w-[5px] bg-[radial-gradient(circle,rgba(242,237,224,0.55)_1px,transparent_1.6px)] bg-[length:5px_9px]" />
    <div className="space-y-[7px]">
      {names.map((name) => (
        <FilmFrame key={name} name={name} />
      ))}
    </div>
  </div>
);

// Hand-drawn gold underline (Just Psalm's marker line, in brand gold)
const Underlined = ({ children }) => (
  <span className="relative inline-block">
    {children}
    <svg
      aria-hidden="true"
      viewBox="0 0 200 8"
      preserveAspectRatio="none"
      fill="none"
      className="absolute -bottom-[5px] left-0 h-[7px] w-full text-gold"
    >
      <path
        d="M1 5.5 C 45 2.5, 110 2, 199 4.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  </span>
);

const BandHalf = ({ hidden }) => (
  <span aria-hidden={hidden || undefined} className="flex shrink-0">
    {[0, 1, 2, 3].map((n) => (
      <span key={n} className="whitespace-nowrap pr-[0.6em]">
        {BAND} &nbsp;&mdash;
      </span>
    ))}
  </span>
);

const Intro = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative isolate scroll-mt-20 overflow-x-clip border-b border-dark bg-white text-dark section-shadow"
    >
      <GridLines />
      {/* Lunaria-style marquee band */}
      <div aria-hidden="true" className="overflow-hidden bg-deep py-[18px] text-light">
        <div className="flex w-max animate-[marquee_70s_linear_infinite] font-body text-[22px] font-light leading-none motion-reduce:animate-none md:text-[30px]">
          <BandHalf />
          <BandHalf hidden />
        </div>
      </div>

      <div className="mx-auto px-6 py-24 md:py-section lg:grid lg:grid-cols-[429px_508px] lg:items-start lg:justify-center lg:gap-x-[159px] lg:px-10">
        {/* Portrait + film strip */}
        <Reveal className="relative w-[72%] max-w-[429px] lg:w-full">
          <div className="relative aspect-[429/582]">
            <Image
              src={portrait}
              alt="Amija Wento, founder of Muse Method, holding a laptop"
              fill
              sizes="(min-width: 1024px) 429px, 72vw"
              className="object-cover object-top"
            />
          </div>
          <div className="absolute top-[47.4%] left-[55.2%] aspect-[308/418] w-[71.8%]">
            <Strip names={strips[0]} className="top-[33.5%] left-[6%] w-[46%]" />
            <Strip names={strips[1]} className="top-[21%] left-[46.4%] w-[47.7%]" />
          </div>
        </Reveal>

        {/* Text */}
        <Reveal delay={150} className="mt-28 lg:mt-0 lg:pt-[31px]">
          <p className="font-display text-[28px] italic leading-none text-deep">
            Meet Amija
          </p>
          <h2
            id="about-heading"
            className="mt-3 max-w-[26rem] font-display text-[36px] font-normal leading-[1.05] text-deep"
          >
            Your brand deserves to be seen.
          </h2>
          <p className="mt-4 font-body text-[12px] font-medium uppercase leading-[1.5] tracking-[0.14em] text-dark">
            Founder, Muse Method Agency &middot; Social media strategist
          </p>

          <div className="mt-7 space-y-5 font-body text-[16px] font-normal leading-[1.75] text-dark">
            <p>
              I started Muse Method with one mission: to help small businesses
              like yours elevate their social media presence, in a way that
              genuinely benefits the business.
            </p>
            <p>
              Social media is how people remember your brand, become
              interested in what you offer and decide to buy. So your
              platforms have to{" "}
              <Underlined>communicate what your brand offers</Underlined>, to
              the people you want to reach.
            </p>
            <p>
              With our creative team, we plan, create and manage your social
              presence, so your brand shows up consistently and looks the way
              it should.
            </p>
            <p className="font-semibold text-deep">
              No matter how big or small your business is, it deserves a social
              media presence that feels like you.
            </p>
          </div>

          <Button href="#inquire" className="mt-9">
            Let&apos;s begin your story
            <span aria-hidden="true">→</span>
          </Button>
        </Reveal>
      </div>
    </section>
  );
};

export default Intro;
