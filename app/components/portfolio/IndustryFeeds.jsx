"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Reveal from "../Reveal";
import lotion from "../../assets/work/body-lotion-flower.jpg";
import shampoo from "../../assets/work/palo-santo-shampoo.jpg";
import sunglasses from "../../assets/work/sunscreen-sunglasses.jpg";
import amber from "../../assets/work/amber-flatlay.jpg";
import swimwear from "../../assets/work/sunscreen-swimwear.jpg";
import necklace from "../../assets/work/necklace-pouch.jpg";
import pouchBracelet from "../../assets/work/leather-pouch-bracelet.jpg";
import pouchSunlight from "../../assets/work/leather-pouch-sunlight.jpg";
import pouchMarble from "../../assets/work/leather-pouch-marble.jpg";
import coffee from "../../assets/work/brew-box-iced-coffee.jpg";
import creatorKit from "../../assets/work/creator-kit-flatlay.jpg";

// Feeds by industry. Three swing tags hang from the top edge on twisted cord,
// like her.social's "Social Media Management Onboarding" tag: a white card
// with clipped top corners, a gold eyelet and the cord knotted through it.
// They sway a little on their own, swing when the pointer brushes them, and
// work as the industry picker (the chosen one turns oxblood). Under them, a
// phone shows that industry's feed. Each feed first appears as the plan, a
// grid of content pillars in the brand's own colours (as in the "how we plan
// your feed" reels), then the tiles flip to the real posts. Tap a post to
// read the caption we wrote. Arrows step through the industries too.
// With reduced motion the tags hang still and the tiles change without
// flipping.
//
// SAMPLE COPY: the brands, handles, numbers, captions and words below are
// made-up stand-ins so the page reads as finished (the photos are real work).
// Swap in real clients, with their OK, before the site goes live.

const industries = [
  {
    tag: ["Beauty", "& skincare"],
    client: "Maison Verelle Skincare",
    handle: "maisonverelle",
    bio: "Small-batch body care, made slowly.",
    stats: ["248", "12.4K", "310"],
    highlights: ["Shop", "Routine", "Reviews"],
    tones: [
      ["#B98272", "#F2EDE0"],
      ["#E6CFC3", "#362017"],
      ["#8A5A4E", "#F2EDE0"],
    ],
    quote: "Our feed finally feels the way our shelves do: calm, warm and considered.",
    name: "Priya S.",
    posts: [
      { photo: shampoo, pillar: "Product", caption: "Palo santo, slowly. Our shampoo is back on the shelf, and it smells like a Sunday morning." },
      { photo: lotion, pillar: "Ingredients", caption: "Shea, oat and a little patience. What goes into every bottle, and why we never rush it." },
      { pillar: "Founder story", day: "Fri" },
      { photo: sunglasses, pillar: "Lifestyle", caption: "Packed for the weekend: SPF first, everything else second." },
      { photo: amber, pillar: "Routine", caption: "Three steps, five minutes, done before the coffee is." },
      { photo: swimwear, pillar: "Seasonal", caption: "The summer edit. The pieces our community keeps reaching for." },
    ],
  },
  {
    tag: ["Jewellery", "& leather"],
    client: "Aster Lane Jewellery",
    handle: "asterlane.studio",
    bio: "Fine pieces, hand-finished, made to be worn daily.",
    stats: ["186", "8,903", "402"],
    highlights: ["New in", "Gifting", "Care"],
    tones: [
      ["#2F2A26", "#F2EDE0"],
      ["#8C7A66", "#F2EDE0"],
      ["#DCD2C4", "#362017"],
    ],
    quote: "Every post sounds like us now, only clearer.",
    name: "Aisha B.",
    posts: [
      { photo: necklace, pillar: "New in", caption: "Meet the Iconic chain. Fine enough for every day, strong enough to keep." },
      { photo: pouchBracelet, pillar: "Packaging", caption: "Every piece leaves the studio in its own leather pouch. Unwrapping is part of the gift." },
      { pillar: "Styling", day: "Thu" },
      { photo: pouchSunlight, pillar: "Craft", caption: "Cut, stitched and stamped by hand. Five hours of work you will never have to think about." },
      { photo: pouchMarble, pillar: "Gifting", caption: "For the person who has everything except this." },
      { pillar: "Behind the bench", day: "Sun" },
    ],
  },
  {
    tag: ["Lifestyle", "& cafés"],
    client: "Linden House Café",
    handle: "lindenhouse.cafe",
    bio: "Coffee, cake and a long table in the sun.",
    stats: ["312", "6,120", "288"],
    highlights: ["Menu", "Events", "Visit"],
    tones: [
      ["#6B6A3C", "#F2EDE0"],
      ["#A8A27C", "#F2EDE0"],
      ["#E4DDC9", "#362017"],
    ],
    quote: "People walk in and order the drink they saw on our page.",
    name: "Theo M.",
    posts: [
      { photo: coffee, pillar: "Menu", caption: "Iced and slow-poured. The drink everyone asks for by the second visit." },
      { photo: "/videos/bts-courtyard-shoot-poster.jpg", pillar: "Community", caption: "Saturday in the courtyard. Bring a friend, stay for the light." },
      { pillar: "Events", day: "Sat" },
      { photo: "/videos/bts-archway-shoot-poster.jpg", pillar: "Behind the scenes", caption: "A look behind our spring shoot, from the first coffee to the last frame." },
      { photo: creatorKit, pillar: "Creator collab", caption: "Our favourite local creators set up shop for the afternoon. Here is what they made." },
      { pillar: "Seasonal menu", day: "Mon" },
    ],
  },
];

const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

// One swing tag. The cord, knot and tag turn together around the top of the
// cord: a damped spring pulled toward a slow idle sway, nudged by the
// pointer's sideways speed and by a small push when the tag is chosen.
const HangingTag = ({ lines, cord, phase, active, kick, onSelect }) => {
  const swing = useRef(null);
  const motion = useRef({ angle: 0, speed: 0 });

  useEffect(() => {
    const el = swing.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let last = 0;
    const step = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      const m = motion.current;
      const idle = 0.02 * Math.sin((now / 1000) * 0.9 + phase);
      m.speed += (-6 * (m.angle - idle) - 0.9 * m.speed) * dt;
      m.angle = clamp(m.angle + m.speed * dt, -0.3, 0.3);
      el.style.transform = `rotate(${m.angle}rad)`;
      frame = requestAnimationFrame(step);
    };
    // Only run while the tag is on screen
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        last = performance.now();
        frame = requestAnimationFrame(step);
      }
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [phase]);

  // A push whenever this tag becomes the chosen one
  useEffect(() => {
    if (kick > 0) motion.current.speed += 0.2;
  }, [kick]);

  const brush = (e) => {
    if (e.pointerType !== "mouse") return;
    motion.current.speed = clamp(motion.current.speed + e.movementX * 0.004, -0.6, 0.6);
  };

  return (
    <div
      ref={swing}
      onPointerMove={brush}
      className="flex origin-top flex-col items-center will-change-transform"
    >
      {/* Twisted cord, then the knot */}
      <span
        aria-hidden="true"
        className="w-[5px] bg-[repeating-linear-gradient(-55deg,#E2D8C8_0_2px,#B7A78E_2px_4px)]"
        style={{ height: cord }}
      />
      <span
        aria-hidden="true"
        className="-mt-px h-[14px] w-[11px] rounded-[5px] bg-[repeating-linear-gradient(-55deg,#E2D8C8_0_2px,#B7A78E_2px_4px)]"
      />
      <div className="relative -mt-[2px] drop-shadow-[0_12px_14px_rgb(0_0_0_/_0.12)]">
        {/* The two ends of the loop, running into the eyelet */}
        <svg
          aria-hidden="true"
          viewBox="0 0 28 30"
          className="pointer-events-none absolute left-1/2 top-0 z-10 w-[28px] -translate-x-1/2"
        >
          <path d="M14 0 L9 27 M14 0 L19 27" stroke="#B7A78E" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M14 0 L9 27 M14 0 L19 27" stroke="#E2D8C8" strokeWidth="1.2" strokeDasharray="2 2" fill="none" />
        </svg>
        <button
          type="button"
          aria-pressed={active}
          onClick={onSelect}
          className={`relative flex h-[150px] w-[104px] cursor-pointer flex-col items-center px-2 pt-[46px] text-center transition-colors duration-500 [clip-path:polygon(22%_0,78%_0,100%_9%,100%_100%,0_100%,0_9%)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:h-[210px] sm:w-[150px] sm:pt-[62px] motion-reduce:transition-none ${
            active ? "bg-deep text-light" : "bg-white text-dark hover:bg-[#FBF9F4]"
          }`}
        >
          {/* Gold eyelet; the hole shows the cream behind */}
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-[16px] size-[20px] -translate-x-1/2 rounded-full border-[4px] border-gold bg-light shadow-[inset_0_1px_2px_rgb(0_0_0_/_0.25)] sm:top-[22px] sm:size-[24px]"
          />
          <span className="font-body text-[8px] font-medium uppercase tracking-[0.18em] sm:text-[10px]">
            Feeds for
          </span>
          <span className="mt-2 font-display text-[16px] leading-[1.15] sm:mt-3 sm:text-[21px]">
            {lines[0]}
            <br />
            {lines[1]}
          </span>
          <span className="absolute inset-x-0 bottom-3 font-body text-[7px] font-medium uppercase tracking-[0.22em] sm:bottom-5 sm:text-[9px]">
            Muse Method.
          </span>
        </button>
      </div>
    </div>
  );
};

const Arrow = ({ flip }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={`w-5 fill-none stroke-current ${flip ? "rotate-180" : ""}`}>
    <path d="M15 5l-7 7 7 7" strokeWidth="1.3" />
  </svg>
);

const IndustryFeeds = () => {
  const [current, setCurrent] = useState(0);
  const [kicks, setKicks] = useState(0);
  const [plan, setPlan] = useState(true);
  const [open, setOpen] = useState(null);
  const phone = useRef(null);
  // Whether the phone has been seen, and which view the visitor wants
  // (the feed, unless they pick the plan)
  const seen = useRef(false);
  const wantPlan = useRef(false);
  const industry = industries[current];

  // The first time the phone comes into view, the plan flips to the feed
  useEffect(() => {
    const el = phone.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.current = true;
        observer.disconnect();
        setTimeout(() => {
          if (!wantPlan.current) setPlan(false);
        }, 900);
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const choose = (index) => {
    const next = (index + industries.length) % industries.length;
    if (next === current) return;
    setCurrent(next);
    setKicks((k) => k + 1);
    setOpen(null);
    // Show the new brand's plan for a moment, then flip it to the feed
    if (!wantPlan.current && seen.current) {
      setPlan(true);
      setTimeout(() => {
        if (!wantPlan.current) setPlan(false);
      }, 900);
    }
  };

  const view = (showPlan) => {
    wantPlan.current = showPlan;
    setPlan(showPlan);
    setOpen(null);
  };

  const post = open !== null ? industry.posts[open] : null;

  return (
    <section
      aria-labelledby="feeds-heading"
      className="relative overflow-hidden bg-white border-y px-6 pb-24 text-dark lg:pb-section"
    >
      {/* The tags, hanging from the top edge */}
      <div className="mx-auto flex max-w-[760px] items-start justify-center gap-5 sm:gap-14">
        {industries.map((item, i) => (
          <HangingTag
            key={item.client}
            lines={item.tag}
            cord={[70, 120, 90][i]}
            phase={i * 2.1}
            active={i === current}
            kick={i === current ? kicks : 0}
            onSelect={() => choose(i)}
          />
        ))}
      </div>

      <div className="mx-auto mt-20 grid max-w-[1040px] items-center gap-16 lg:mt-24 lg:grid-cols-[1fr_320px] lg:gap-28">
        <Reveal>
          <p className="type-label text-dark-muted">Feeds by industry</p>
          <h2 id="feeds-heading" className="mt-5 max-w-[460px] type-h2">
            One method, a feed made for your world
          </h2>
          <p className="mt-8 max-w-[30rem] type-body">
            Choose a tag. Each feed starts as a plan of content pillars in the
            brand&apos;s own colours, then becomes the posts its audience
            sees. Tap a post to read the caption we wrote.
          </p>

          <figure aria-live="polite" className="mt-12 border-t border-dark/20 pt-10">
            <p className="type-label">
              0{current + 1} / 0{industries.length} &middot; {industry.tag.join(" ")}
            </p>
            <blockquote className="mt-5 max-w-[30rem] type-quote">
              &ldquo;{industry.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6 type-label text-dark-muted">
              &ndash; {industry.name}, {industry.client}
            </figcaption>
          </figure>

          <div className="mt-10 flex gap-3">
            <button
              type="button"
              aria-label="Previous industry"
              onClick={() => choose(current - 1)}
              className="grid size-12 cursor-pointer place-items-center border border-dark/40 transition-colors duration-300 hover:border-deep hover:bg-deep hover:text-light motion-reduce:transition-none"
            >
              <Arrow />
            </button>
            <button
              type="button"
              aria-label="Next industry"
              onClick={() => choose(current + 1)}
              className="grid size-12 cursor-pointer place-items-center border border-dark/40 transition-colors duration-300 hover:border-deep hover:bg-deep hover:text-light motion-reduce:transition-none"
            >
              <Arrow flip />
            </button>
          </div>
        </Reveal>

        <div className="mx-auto w-[300px]">
          {/* The phone */}
          <div ref={phone} className="rounded-[46px] bg-black p-[10px]">
            <div className="relative h-[600px] overflow-hidden rounded-[36px] bg-white font-body text-black">
              <div aria-hidden="true" className="absolute left-1/2 top-[10px] z-30 h-[24px] w-[88px] -translate-x-1/2 rounded-full bg-black" />
              <div aria-hidden="true" className="relative z-20 flex h-[44px] items-center justify-between bg-white px-7 pt-1 text-[12px] font-semibold">
                <span>9:41</span>
                <span className="flex items-end gap-[2px]">
                  <span className="h-[4px] w-[3px] bg-black" />
                  <span className="h-[6px] w-[3px] bg-black" />
                  <span className="h-[8px] w-[3px] bg-black" />
                  <span className="ml-1 h-[9px] w-[18px] rounded-[2px] border border-black" />
                </span>
              </div>

              {/* Profile and grid; scrolls inside the phone */}
              <div className="absolute inset-x-0 bottom-0 top-[44px] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <p className="px-4 text-center text-[13px] font-semibold">{industry.handle}</p>
                <div className="mt-3 flex items-center gap-5 px-4">
                  <span
                    aria-hidden="true"
                    className="grid size-[62px] shrink-0 place-items-center rounded-full font-display text-[24px]"
                    style={{ background: industry.tones[0][0], color: industry.tones[0][1] }}
                  >
                    {industry.client[0]}
                  </span>
                  <dl className="flex flex-1 justify-between text-center text-[11px]">
                    {["posts", "followers", "following"].map((label, i) => (
                      <div key={label} className="flex flex-col-reverse">
                        <dt className="text-black/60">{label}</dt>
                        <dd className="text-[14px] font-semibold">{industry.stats[i]}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <p className="mt-3 px-4 text-[11px] font-semibold">{industry.client}</p>
                <p className="px-4 text-[11px] text-black/75">{industry.bio}</p>
                <div aria-hidden="true" className="mt-3 grid grid-cols-2 gap-1.5 px-4 text-[11px] font-semibold">
                  <span className="rounded-md bg-[#0095F6] py-1.5 text-center text-white">Follow</span>
                  <span className="rounded-md bg-black/[0.06] py-1.5 text-center">Message</span>
                </div>
                <ul aria-hidden="true" className="mt-4 flex gap-4 px-4">
                  {industry.highlights.map((label, i) => (
                    <li key={label} className="flex flex-col items-center gap-1 text-[10px]">
                      <span className="size-[50px] rounded-full border border-black/15 p-[3px]">
                        <span className="block size-full rounded-full" style={{ background: industry.tones[i % 3][0] }} />
                      </span>
                      {label}
                    </li>
                  ))}
                </ul>
                <div aria-hidden="true" className="mt-3 flex justify-center border-b border-black/10">
                  <svg viewBox="0 0 24 24" className="mb-2 w-5 fill-none stroke-black">
                    <path d="M3 3h18v18H3zM9 3v18M15 3v18M3 9h18M3 15h18" strokeWidth="1.5" />
                  </svg>
                </div>

                <ul className="grid grid-cols-3 gap-[2px]">
                  {industry.posts.map((item, i) => {
                    const [bg, fg] = industry.tones[i % 3];
                    const flipped = !plan && Boolean(item.photo);
                    return (
                      <li key={`${current}-${item.pillar}`} className="relative aspect-[3/4] [perspective:700px]">
                        <div
                          className="relative size-full transition-transform duration-700 ease-[cubic-bezier(0.3,0.7,0.2,1)] [transform-style:preserve-3d] motion-reduce:transition-none"
                          style={{
                            transform: flipped ? "rotateY(180deg)" : "none",
                            transitionDelay: `${i * 80}ms`,
                          }}
                        >
                          {/* The plan: a content pillar in the brand's colours */}
                          <div
                            aria-hidden={flipped}
                            className="absolute inset-0 flex flex-col items-center justify-center px-1 text-center [backface-visibility:hidden]"
                            style={{ background: bg, color: fg }}
                          >
                            <span className="text-[9px] font-semibold uppercase leading-tight tracking-[0.08em]">
                              {item.pillar}
                            </span>
                            {item.day && (
                              <span
                                className={`mt-1.5 text-[8px] uppercase tracking-[0.1em] transition-opacity duration-500 ${
                                  plan ? "opacity-0" : "opacity-80"
                                }`}
                              >
                                Scheduled &middot; {item.day}
                              </span>
                            )}
                          </div>
                          {/* The feed: the real post */}
                          {item.photo && (
                            <button
                              type="button"
                              tabIndex={flipped ? 0 : -1}
                              aria-hidden={!flipped}
                              aria-label={`Open the ${item.pillar.toLowerCase()} post`}
                              onClick={() => setOpen(i)}
                              className="absolute inset-0 cursor-pointer overflow-hidden bg-black/10 [backface-visibility:hidden] [transform:rotateY(180deg)]"
                            >
                              <Image src={item.photo} alt="" fill sizes="100px" className="object-cover" />
                            </button>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
                <p aria-hidden="true" className="py-6 text-center text-[10px] text-black/40">
                  {industry.handle}
                </p>
              </div>

              {/* One post, opened like Instagram */}
              <div
                aria-hidden={!post}
                className={`absolute inset-x-0 bottom-0 top-[44px] z-10 overflow-y-auto bg-white [scrollbar-width:none] [&::-webkit-scrollbar]:hidden transition-transform duration-500 ease-[cubic-bezier(0.3,0.7,0.2,1)] motion-reduce:transition-none ${
                  post ? "translate-x-0" : "pointer-events-none translate-x-full"
                }`}
              >
                {post && (
                  <>
                    <div className="flex items-center gap-3 border-b border-black/10 px-3 pb-2">
                      <button
                        type="button"
                        aria-label="Back to the grid"
                        onClick={() => setOpen(null)}
                        className="grid size-8 cursor-pointer place-items-center"
                      >
                        <Arrow />
                      </button>
                      <span className="text-[12px] font-semibold">Posts</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-2">
                      <span
                        aria-hidden="true"
                        className="grid size-7 place-items-center rounded-full font-display text-[12px]"
                        style={{ background: industry.tones[0][0], color: industry.tones[0][1] }}
                      >
                        {industry.client[0]}
                      </span>
                      <span className="text-[11px] font-semibold">{industry.handle}</span>
                    </div>
                    <div className="relative aspect-[4/5] bg-black/5">
                      <Image src={post.photo} alt={`${industry.client}: ${post.pillar} post`} fill sizes="280px" className="object-cover" />
                    </div>
                    <div aria-hidden="true" className="flex gap-3 px-3 pt-2.5">
                      <svg viewBox="0 0 24 24" className="w-5 fill-none stroke-black"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" strokeWidth="1.6" /></svg>
                      <svg viewBox="0 0 24 24" className="w-5 fill-none stroke-black"><path d="M20 12a8 8 0 1 1-3.2-6.4L20 4l-.8 4" strokeWidth="1.6" /></svg>
                      <svg viewBox="0 0 24 24" className="w-5 fill-none stroke-black"><path d="M21 3L10 14M21 3l-7 18-4-7-7-4z" strokeWidth="1.6" /></svg>
                    </div>
                    <p className="px-3 pt-2 pb-6 text-[11px] leading-[1.5]">
                      <span className="font-semibold">{industry.handle}</span> {post.caption}
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* The plan or the feed */}
          <div role="group" aria-label="Show" className="mt-6 grid grid-cols-2 border border-dark/40">
            {[
              ["The plan", true],
              ["The feed", false],
            ].map(([label, value]) => (
              <button
                key={label}
                type="button"
                aria-pressed={plan === value}
                onClick={() => view(value)}
                className={`cursor-pointer py-3 font-body text-[11px] font-medium uppercase tracking-wider transition-colors duration-300 motion-reduce:transition-none ${
                  plan === value ? "bg-deep text-light" : "hover:bg-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustryFeeds;
