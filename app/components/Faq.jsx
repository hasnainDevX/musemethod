import Image from "next/image";
import Reveal from "./Reveal";
import linen from "../assets/textures/linen-grid.png";

// FAQ, laid out like Soul Coast Creative's (measured at 1366px): centred
// heading, one 581px column of questions, a thin plus on the right and a rule
// under each. Answers come from Muse Method's service guides.

const faqs = [
  {
    q: "How do I get started?",
    a: "Book a free discovery call. We will talk through your brand, your goals and which package fits, then send you the next steps.",
  },
  {
    q: "Which platforms do you manage?",
    a: "Our social media management packages are built for Instagram, from profile optimisation and feed planning to posting, stories and engagement.",
  },
  {
    q: "What is included in social media management?",
    a: "A profile audit and optimisation, feed planning and a moodboard, strategy and a monthly content calendar, three posts a week, two stories a day three days a week, video editing, carousel design, captions, hashtags, scheduling, engagement and a monthly report with a walk-through call.",
  },
  {
    q: "How much do your services cost?",
    a: "Done-for-you content starts at $225, content strategy at $250, brand strategy at $300 and social media management at $425 a month. Instagram audits are around $75 and consulting calls around $55.",
  },
  {
    q: "Do I need to film my own content?",
    a: "Only if you want to. With management, we send scripts and guidance so you can film raw footage for reels, and we handle the editing. If you would rather not film at all, book a content shoot or UGC.",
  },
  {
    q: "What is the difference between Content Studio and Content Muse?",
    a: "Content Studio is a one-hour shoot with 10 edited photos, 15 organic photo and video clips and one round of revisions. Content Muse is a two-hour shoot with 15 edited photos, 20 clips, two rounds of revisions and extended usage rights. Both include a pre-shoot planning call.",
  },
  {
    q: "How quickly will I get my Instagram audit?",
    a: "Within 24 to 48 hours of payment. You receive a live presentation through Loom with strategic recommendations and your next steps.",
  },
  {
    q: "Do you offer custom packages?",
    a: "Yes. We curate custom packages and monthly retainers for brands that need something more tailored. Ask about them on your discovery call.",
  },
];

const Plus = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 33 33"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    className="size-[33px] shrink-0 transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
  >
    <path d="M16.5 3v27M3 16.5h27" />
  </svg>
);

const Faq = () => {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative isolate scroll-mt-20 overflow-hidden bg-light px-6 py-24 text-dark md:py-section"
    >
      {/* Linen texture under a cream wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <Image
          src={linen}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-light/80" />
      </div>

      <Reveal>
        <h2
          id="faq-heading"
          className="text-center font-display text-[30px] font-normal leading-none md:text-[40px]"
        >
          <span className="uppercase">Frequently asked</span>{" "}
          <em className="italic">Questions</em>
        </h2>
      </Reveal>

      <div className="mx-auto mt-10 max-w-[581px] md:mt-14">
        {faqs.map((item) => (
          <details key={item.q} className="group border-b border-dark/70">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-8 pt-9 pb-5 [&::-webkit-details-marker]:hidden">
              <span className="font-hairline text-[24px] font-light leading-[1.05] md:text-[30px]">
                {item.q}
              </span>
              <Plus />
            </summary>
            <p className="max-w-[32rem] pb-8 font-body text-[16px] font-normal leading-[1.75] text-dark">
              {item.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
};

export default Faq;
