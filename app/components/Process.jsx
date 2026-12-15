import Image from "next/image";
import paper from "../assets/textures/paper-fibre.jpeg";

// The process, laid out like Occasions by Nicole's "Love Notes" (measured at
// 1366x768): warm paper, two giant pale words bleeding off the edges, a clip
// of Amija where Nicole has a portrait, and oxblood cards with their text
// centred both ways. The section scrolls in like any other;
// once it fills the screen it holds still, and the next cards scroll up one at
// a time and stack in the same spot, each turned a little differently (3°,
// -2°, 0°, 3°), so the edges of the earlier cards show behind the newest one.
// When the last card lands, the section scrolls away normally.
//
// How: the scene is a screen-tall sticky block at the top of a section four
// screens tall. Each card sits in its own screen-tall sticky slot, one screen
// apart, so card 1 arrives with the scene and each later card rises into
// place one screen of scrolling after the one before.
//
// Copy follows Amija's PROCESS highlight on Instagram (draft, for the final
// copy pass).

const steps = [
  {
    lead: "Every service starts with an audit.",
    body: "It gives us a clear foundation to build a tailored strategy, one that supports both your brand and your business.",
    label: "01 · The audit",
  },
  {
    lead: "Strategy first, so every post has a reason.",
    body: "Every content idea and caption grows from an in-depth strategy deck, which keeps your content valuable and consistent.",
    label: "02 · The strategy",
  },
  {
    lead: "Everything in one place, so you are never left guessing.",
    body: "Every step is intentional and clearly mapped out, and your client portal keeps it all organized from start to finish.",
    label: "03 · The client portal",
  },
  {
    lead: "Reporting shows what is working.",
    body: "It is the most valuable part of the process: it tells us whether our work is supporting your business, and we adjust the approach to fit what your brand needs.",
    label: "04 · The monthly report",
  },
];

// Per-card turn, as on Nicole's cards (a little less on phones)
const TURN = [
  "rotate-[1.5deg] lg:rotate-3",
  "-rotate-1 lg:-rotate-2",
  "rotate-0",
  "rotate-[1.5deg] lg:rotate-3",
];

const Process = () => {
  return (
    <section
      aria-labelledby="process-heading"
      className="relative isolate text-light"
      style={{ height: `${steps.length * 100}svh` }}
    >
      {/* The scene behind the cards: arrives with the section, then holds */}
      <div className="sticky top-0 h-svh overflow-hidden bg-[color-mix(in_srgb,var(--color-light)_91%,var(--color-dark))]">
        <Image
          src={paper}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-70 mix-blend-multiply"
        />

        {/* Measured against Nicole's at 1366x768: first word's caps start 9px
            from the top, second word's 221px above the bottom edge */}
        <h2
          id="process-heading"
          className="font-hairline font-extralight uppercase leading-[0.8] text-white/85"
        >
          <span className="absolute top-[7svh] left-[0.03em] text-[19vw] lg:top-[0.115em] lg:left-[0.07em] lg:text-[18.3vw]">
            The
          </span>
          <span className="absolute top-[calc(7svh+17vw)] left-[9vw] text-[19vw] lg:top-auto lg:bottom-0 lg:left-0 lg:text-[18.3vw]">
            Process
          </span>
        </h2>

        {/* Amija working at her desk, under the cards (desktop only, where
            Nicole has a portrait). 8s from her desk footage, 720px. */}
        <div className="absolute inset-x-0 mx-auto hidden h-full max-w-[1366px] lg:block">
          <div className="absolute top-[55%] left-[16.18%] aspect-[305/419] w-[22.33%] -translate-y-1/2 overflow-hidden bg-dark">
            <video
              src="/videos/process-amija-desk-working.mp4"
              poster="/videos/process-amija-desk-working.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Amija working on her laptop at a sunlit desk"
              className="absolute inset-0 size-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Cards: one screen-tall sticky slot each, stacking in one place */}
      <ol className="absolute inset-0">
        {steps.map((step, i) => (
          <li
            key={step.label}
            className="pointer-events-none sticky top-0 h-svh"
          >
            <div className="relative mx-auto h-full max-w-[1366px]">
              <article
                className={`pointer-events-auto absolute top-[56%] right-5 left-5 flex -translate-y-1/2 flex-col items-center justify-center bg-deep px-7 py-9 text-center lg:top-[48.6%] lg:right-auto lg:left-[65.9%] lg:min-h-[min(25.9vw,354px)] lg:w-[37.26%] lg:-translate-x-1/2 lg:px-[min(4.7vw,64px)] lg:py-[min(2.6vw,36px)] ${TURN[i]}`}
              >
                <p className="font-display text-[22px] font-normal leading-[1.3] lg:text-[24px]">
                  {step.lead}
                </p>
                <p className="mt-5 font-body text-[15px] font-normal leading-[1.6]">
                  {step.body}
                </p>
                <p className="mt-7 font-body text-[11px] font-medium uppercase leading-[1.5] tracking-[0.12em] lg:mt-8">
                  {step.label}
                </p>
              </article>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Process;
