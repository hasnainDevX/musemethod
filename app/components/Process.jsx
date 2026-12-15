import Button from "./Button";

// The process, laid out like Occasions by Nicole's "Love Notes" (measured at
// 1366x768): a studio clip (Nicole has warm paper), "The Process" in giant
// pale letters centred at the top, and cream cards centred below it with
// their text centred both ways. The section scrolls in like any other;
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
      className="relative isolate text-light section-shadow"
      style={{ height: `${steps.length * 100}svh` }}
    >
      {/* The scene behind the cards: arrives with the section, then holds.
          --nav-h is the pinned nav bar's height on pages that have one
          (About), so the scene holds just below the bar instead of under it */}
      <div className="sticky top-[var(--nav-h,0px)] h-[calc(100svh_-_var(--nav-h,0px))] overflow-hidden bg-dark">
        {/* Amija in the studio, in place of the paper texture, under a
            black wash, so the giant words and cream cards stand out */}
        <video
          src="/videos/process-amija-workspace-walk.mp4"
          poster="/videos/process-amija-workspace-walk.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/55" />

        {/* Title centred at the top: one line on desktop, two stacked on
            phones */}
        <h2
          id="process-heading"
          className="absolute inset-x-0 top-[7svh] text-center font-hairline text-[19vw] font-extralight uppercase leading-[0.8] text-white/85 lg:top-[4svh] lg:whitespace-nowrap lg:text-[13vw]"
        >
          The{" "}
          <br className="lg:hidden" />
          Process
        </h2>

        {/* Amija working at her desk, under the cards (desktop only, where
            Nicole has a portrait). 8s from her desk footage, 720px. */}
        <div className="absolute inset-x-0 mx-auto hidden h-full max-w-[1366px] lg:block">
          {/* <div className="absolute top-[55%] left-[16.18%] aspect-[305/419] w-[22.33%] -translate-y-1/2 overflow-hidden bg-dark">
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
          </div> */}
        </div>
      </div>

      {/* Cards: one screen-tall sticky slot each, stacking in one place */}
      <ol className="absolute inset-0">
        {steps.map((step, i) => (
          <li
            key={step.label}
            className="pointer-events-none sticky top-[var(--nav-h,0px)] h-[calc(100svh_-_var(--nav-h,0px))]"
          >
            <div className="relative mx-auto h-full max-w-[1366px]">
              <article
                className={`pointer-events-auto absolute top-[56%] right-5 left-5 flex -translate-y-1/2 flex-col items-center justify-center bg-light text-deep px-7 py-9 text-center lg:top-[58%] lg:right-auto lg:left-1/2 lg:min-h-[min(25.9vw,354px)] lg:w-[37.26%] lg:-translate-x-1/2 lg:px-[min(4.7vw,64px)] lg:py-[min(2.6vw,36px)] ${TURN[i]}`}
              >
                {/* Double gold hairline frame inside the card */}
                <span aria-hidden="true" className="pointer-events-none absolute inset-[10px] border border-gold/60" />
                <span aria-hidden="true" className="pointer-events-none absolute inset-[15px] border border-gold/60" />
                <p className="font-display text-[22px] font-normal leading-[1.3] lg:text-[24px]">
                  {step.lead}
                </p>
                <p className="mt-5 font-body text-[15px] font-normal leading-[1.6]">
                  {step.body}
                </p>
                <p className="mt-7 font-body text-[11px] font-medium uppercase leading-[1.5] tracking-[0.12em] lg:mt-8">
                  {step.label}
                </p>
                {/* The last card closes the story with a next step */}
                {i === steps.length - 1 && (
                  <Button href="/services#audits" className="mt-6">
                    Begin with your audit
                  </Button>
                )}
              </article>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Process;
