// Step-by-step process accordion, taken out of Services when the services list
// moved to the Occasions by Nicole layout. Not on the page right now: kept so
// the copy is not lost while nothing is committed. Render <Process /> in
// app/page.js to bring it back, or delete this file.

const steps = [
  {
    title: "Discovery Call + Profile Audit",
    body: "We start with a free discovery call to understand your brand, your audience and your goals, then audit and optimise your profile for search.",
  },
  {
    title: "Strategy + Content Calendar",
    body: "Feed planning and a moodboard, your social media strategy and a monthly content calendar, with scripts and guidance for any reels you film yourself.",
  },
  {
    title: "Creation, Captions + Scheduling",
    body: "Reels edited, carousels designed, captions, copy and hashtags written, then everything scheduled: three posts a week, plus stories.",
  },
  {
    title: "Engagement + Monthly Report",
    body: "Engagement with your target audience each week, then a monthly report with a walk-through call, so you always know what is working and what comes next.",
  },
];

const Chevron = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1"
    className="size-6 shrink-0 transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none lg:size-[1.9vw]"
  >
    <path d="M4 8.5l8 8 8-8" />
  </svg>
);

const Process = () => {
  return (
    <section aria-labelledby="process-heading" className="bg-light text-dark">
      <div className="px-6 pt-20 lg:pl-[3.9vw] lg:pr-[3vw] lg:pt-group">
        <p className="font-body text-[12px] font-medium uppercase leading-[1.5] tracking-[0.14em] text-dark-muted">
          Our step-by-step process
        </p>
        <h2
          id="process-heading"
          className="mt-6 font-display text-[34px] font-normal leading-[1.043] lg:mt-[2.56vw] lg:text-[3.1vw]"
        >
          Posting without <em className="italic">a plan</em> is posting without
          results
        </h2>
        <p className="mt-4 font-body text-[18px] font-light leading-[1.3] lg:mt-2 lg:text-[1.657vw]">
          That&apos;s why every package starts with your brand, your audience and
          your goals, then turns them into content that is planned, created and
          reported on.
        </p>
      </div>

      <div className="mt-14 lg:mt-16">
        {steps.map((step, i) => (
          <details key={step.title} className="group border-t border-dark">
            <summary className="flex min-h-[88px] cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 lg:py-0 [&::-webkit-details-marker]:hidden lg:min-h-[7.47vw] lg:pl-[3.7vw] lg:pr-[4.9vw]">
              <span className="flex flex-wrap items-baseline gap-x-3">
                <span className="font-body text-[16px] font-light uppercase lg:text-[1.657vw]">
                  Step {i + 1}
                </span>
                <span className="font-display text-[24px] italic leading-[1.2] lg:text-[2.26vw]">
                  {step.title}
                </span>
              </span>
              <Chevron />
            </summary>
            <p className="max-w-[40rem] px-6 pb-8 font-body text-[16px] font-light leading-[1.6] lg:max-w-[46vw] lg:pl-[3.7vw] lg:pb-[2.4vw] lg:text-[1.3vw]">
              {step.body}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
};

export default Process;
