"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// "From scroll to sale": how a feed turns a stranger into a client, as a
// funnel you can play with. Four stacked layers narrow toward the bottom;
// gold dots (people) fall through them, fewer at each stage, and two reach
// "New clients". While the section is on screen the layers fill with cream
// one at a time, top to bottom, on a loop (the filled one empties as the
// next fills), and the stage beside it follows: what the audience is
// thinking, the job the content does, what we post there and which of our
// services covers it. Choosing a layer jumps to it and the loop carries on
// from there; it only pauses while a keyboard user is on a layer. With
// reduced motion the dots are hidden and nothing steps on its own. Draft
// copy, for the final copy pass.

const stages = [
  {
    name: "Discover",
    thought: "Who is this?",
    job: "Short, scroll-stopping content puts your brand in front of people who have never heard of you.",
    posts: ["Reels", "Trending audio", "Collaborations", "UGC"],
    service: "Content shoots + UGC",
  },
  {
    name: "Connect",
    thought: "I like their style.",
    job: "Once they notice you, a consistent look and voice gives them a reason to follow and keep watching.",
    posts: ["Carousels", "Stories", "Behind the scenes", "Meet the team"],
    service: "Social media management",
  },
  {
    name: "Trust",
    thought: "They know their craft.",
    job: "Proof turns interest into belief: real results, reviews and a look at how you work.",
    posts: ["Client results", "Reviews", "How-tos", "Your process"],
    service: "Content + brand strategy",
  },
  {
    name: "Book",
    thought: "I'm ready.",
    job: "When they are ready, the next step should be easy: a clear offer and one obvious way to take it.",
    posts: ["Clear offers", "Link in bio", "DM prompts", "Highlights"],
    service: "Audits + consulting calls",
  },
];

// Each layer's outline: 76px tall with 6px gaps, the funnel narrowing evenly
// from the full width at the top to 30% at the bottom.
const shapes = [
  "polygon(0% 0, 100% 0, 91.7% 100%, 8.3% 100%)",
  "polygon(8.9% 0, 91.1% 0, 82.8% 100%, 17.2% 100%)",
  "polygon(17.8% 0, 82.2% 0, 73.9% 100%, 26.1% 100%)",
  "polygon(26.7% 0, 73.3% 0, 65% 100%, 35% 100%)",
];

// The falling dots: start (x0) and end (x1) across the width in %, the depth
// they reach (y1, px) and where they start in the loop. Five leave after the
// first stage, four after the second, three after the third, two convert.
const dots = [
  [22, 30, 76], [48, 40, 76], [71, 66, 76], [35, 24, 76], [84, 75, 76],
  [15, 28, 158], [60, 70, 158], [42, 36, 158], [77, 62, 158],
  [28, 38, 240], [55, 58, 240], [68, 46, 240],
  [40, 50, 356], [62, 50, 356],
].map(([x0, x1, y1], i) => ({ x0, x1, y1, delay: -((i * 0.53) % 7) }));

const ContentFunnel = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const section = useRef(null);
  const stage = stages[active];

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.35,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Fill the next layer every 3.2s while on screen; a choice restarts the
  // count from the chosen layer
  useEffect(() => {
    if (paused || !inView || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setActive((a) => (a + 1) % stages.length), 3200);
    return () => clearTimeout(timer);
  }, [active, paused, inView]);

  return (
    <section
      ref={section}
      aria-labelledby="funnel-heading"
      className="relative overflow-hidden bg-deep px-6 section-y text-light"
    >
      {/* Phones: heading, funnel, then the stage, so a tap shows its text
          right below. Desktop: heading over the stage, funnel beside them. */}
      <div className="mx-auto grid max-w-[1080px] gap-x-24 gap-y-14 lg:grid-cols-[1fr_460px] lg:gap-y-12">
        <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
          <p className="type-label text-gold">How content sells</p>
          <h2 id="funnel-heading" className="mt-5 type-h2">
            From scroll to sale
          </h2>
          <p className="mt-12 max-w-[32rem] type-body text-light/85">
            Every post has a job. Some reach new people, some earn their
            trust, and some invite them to book. This is how a feed turns a
            stranger into a client.
          </p>
          <Link
            href="/plan"
            className="mt-7 inline-block border-b border-gold pb-1 type-label text-light transition-colors duration-300 hover:text-gold motion-reduce:transition-none"
          >
            Plan a free month on this funnel
          </Link>
        </div>

        <div className="order-last min-h-[330px] border-t border-light/25 pt-10 lg:order-none lg:col-start-1 lg:row-start-2">
          <p className="type-label text-gold">
            Stage 0{active + 1} &middot; {stage.name}
          </p>
          <p className="mt-4 type-tagline">&ldquo;{stage.thought}&rdquo;</p>
          <p className="mt-6 max-w-[32rem] type-body text-light/85">{stage.job}</p>
          <p className="mt-8 type-label text-light-muted">What I post here</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {stage.posts.map((item) => (
              <li
                key={item}
                className="border border-light/30 px-3 py-1.5 font-body text-[11px] font-medium uppercase tracking-wider"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-8 type-body text-light/85">
            How I help: <span className="text-light">{stage.service}</span>
          </p>
        </div>

        {/* The funnel */}
        <div
          className="relative mx-auto w-full max-w-[460px] self-center pb-16 [container-type:inline-size] lg:col-start-2 lg:row-span-2 lg:row-start-1"
        >
          <ol className="flex flex-col gap-[6px]">
            {stages.map((item, i) => (
              <li key={item.name}>
                <button
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  onFocus={(e) => {
                    if (!e.currentTarget.matches(":focus-visible")) return;
                    setPaused(true);
                    setActive(i);
                  }}
                  onBlur={() => setPaused(false)}
                  className={`relative flex h-[76px] w-full cursor-pointer flex-col items-center justify-center bg-light/[0.07] text-center transition-colors duration-700 hover:bg-light/15 motion-reduce:transition-none ${
                    i === active ? "text-deep" : "text-light"
                  }`}
                  style={{ clipPath: shapes[i] }}
                >
                  {/* The cream fill, pouring in from the top */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 origin-top bg-light transition-transform duration-700 ease-[cubic-bezier(0.45,0,0.2,1)] motion-reduce:transition-none ${
                      i === active ? "scale-y-100" : "scale-y-0"
                    }`}
                  />
                  <span className="relative font-body text-[10px] font-medium uppercase tracking-[0.16em] opacity-70">
                    0{i + 1}
                  </span>
                  <span className="relative mt-1 font-display text-[20px] leading-none">{item.name}</span>
                </button>
              </li>
            ))}
          </ol>

          {/* People falling through; fewer at each stage */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[360px] motion-reduce:hidden">
            {dots.map((dot, i) => (
              <span
                key={i}
                className="absolute left-0 top-0 -ml-[3px] size-[6px] rounded-full bg-gold animate-[funnel-drop_linear_infinite]"
                style={{
                  "--x0": dot.x0,
                  "--x1": dot.x1,
                  "--y1": `${dot.y1}px`,
                  animationDuration: `${2.4 + (dot.y1 / 356) * 4.6}s`,
                  animationDelay: `${dot.delay}s`,
                }}
              />
            ))}
          </div>

          {/* Where the two land */}
          <div className="absolute inset-x-0 top-[340px] flex flex-col items-center">
            <span aria-hidden="true" className="size-[22px] rounded-full border border-gold" />
            <span className="mt-3 type-label text-gold">New clients</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContentFunnel;
