"use client";

import Link from "next/link";
import Image from "next/image";
import weave from "../../assets/textures/canvas.png";
import { useEffect, useRef, useState } from "react";

// "From scroll to sale": how a feed turns a stranger into a client, as a
// funnel you can play with, on oxblood pressed with a linen weave. Four
// stacked layers narrow toward a gold hairline and "New clients". While the section is on screen the layers fill with cream
// one at a time, top to bottom, on a loop (the filled one empties as the
// next fills), and the stage beside it follows: what the audience is
// thinking, the job the content does, what we post there and which of our
// services covers it. Choosing a layer jumps to it and the loop carries on
// from there; it only pauses while a keyboard user is on a layer. With
// reduced motion nothing steps on its own. (The falling gold dots, the ring
// and the boxed post chips were removed on 24 Dec 2026 as AI slop.)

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
      className="relative isolate overflow-hidden px-6 section-y text-white"
    >
      {/* Oxblood with a linen weave pressed into it, like "Take the shot" */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-deep">
        <Image src={weave} quality={50} alt="" fill sizes="100vw" className="object-cover contrast-[2.2] mix-blend-multiply" />
      </div>
      {/* Phones: heading, funnel, then the stage, so a tap shows its text
          right below. Desktop: heading over the stage, funnel beside them. */}
      <div className="mx-auto grid max-w-[1080px] gap-x-24 gap-y-14 lg:grid-cols-[1fr_460px] lg:gap-y-12">
        <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
          <h2 id="funnel-heading" className="type-h2">
            From scroll to sale
          </h2>
          <p className="mt-12 max-w-[32rem] type-body text-white">
            Every post has a job. Some reach new people, some earn their
            trust, and some invite them to book. This is how a feed turns a
            stranger into a client.
          </p>
          <Link
            href="/plan"
            className="mt-7 inline-block border-b border-gold pb-1 type-label text-white transition-colors duration-300 hover:text-gold motion-reduce:transition-none"
          >
            Plan a free month on this funnel
          </Link>
        </div>

        <div className="order-last min-h-[330px] border-t border-light/25 pt-10 lg:order-none lg:col-start-1 lg:row-start-2">
          <p className="type-tagline">&ldquo;{stage.thought}&rdquo;</p>
          <p className="mt-6 max-w-[32rem] type-body text-white">{stage.job}</p>
          <p className="mt-8 type-label text-white">What I post here</p>
          <ul className="mt-4 grid gap-x-10 gap-y-2.5 sm:grid-cols-2">
            {stage.posts.map((item) => (
              <li key={item} className="flex items-center gap-3 type-body text-white">
                <span aria-hidden="true" className="h-px w-4 shrink-0 bg-gold" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-8 type-body text-white">
            How I help: <span className="text-white">{stage.service}</span>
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
                  className={`relative flex h-[76px] w-full cursor-pointer flex-col items-center justify-center bg-black/30 text-center transition-colors duration-700 hover:bg-black/45 motion-reduce:transition-none ${
                    i === active ? "text-black" : "text-white"
                  }`}
                  style={{ clipPath: shapes[i] }}
                >
                  {/* The cream fill, pouring in from the top */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 origin-top bg-light transition-transform duration-700 ease-brand motion-reduce:transition-none ${
                      i === active ? "scale-y-100" : "scale-y-0"
                    }`}
                  />
                  <span className="relative font-display text-[20px] leading-none">{item.name}</span>
                </button>
              </li>
            ))}
          </ol>

          {/* Where the two land */}
          <div className="absolute inset-x-0 top-[330px] flex flex-col items-center">
            <span aria-hidden="true" className="h-8 w-px bg-gold" />
            <span className="mt-3 type-label text-white">New clients</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContentFunnel;
