"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Reveal from "../Reveal";

// Feeds by industry. Four swing tags hang from the top edge on twisted cord,
// like her.social's "Social Media Management Onboarding" tag: a white card
// with clipped top corners, a gold eyelet and the cord knotted through it.
// They sway a little on their own, swing when the pointer brushes them, and
// work as the industry picker (the chosen one turns oxblood). Under them, a
// phone shows that industry's feed. Where Amija mapped the content pillars
// first, the feed appears as that plan, then the tiles flip to the posts it
// became. Tap a post to see it up close. Arrows step through the industries
// too. With reduced motion the tags hang still and the tiles change without
// flipping.
//
// All four feeds are Amija's real work (her Drive, 18 Dec 2026): the
// skincare and ThriftyGirl pillar plans with their feeds, the jewellery feed
// from her UGC shoot for Slide Jewelry, and Niya's Takeout's grid. Amija
// confirmed on 23 Dec 2026: the skincare (and haircare) content is sample
// work for her UGC portfolio, not a client; the jewellery and leather pouch
// content was free UGC she made for Slide Jewelry. Each
// mockup is cut into its posts in public/feeds (the plan and post tiles
// line up one to one). No follower numbers or captions: only what she made.

const SKINCARE_PILLARS = ["Aesthetic", "Testimonial", "Application", "Product launch", "Objections", "UGC", "Story behind the product", "Sneak peek", "Aesthetic"];
const THRIFT_PILLARS = ["Promotion", "Product highlight", "How-to", "Trend", "Promotion", "Connect", "Awareness", "Seasonal", "UGC"];

// The posts of one feed, and its plan where there is one
const feed = (folder, count, pillars) =>
  Array.from({ length: count }, (_, i) => ({
    photo: `/feeds/${folder}/post-${i + 1}.jpg`,
    plan: pillars ? `/feeds/${folder}/plan-${i + 1}.jpg` : null,
    pillar: pillars ? pillars[i] : null,
  }));

const industries = [
  {
    tag: ["Beauty", "& skincare"],
    name: "Skincare feed",
    about: "Sample feed from my UGC portfolio",
    tone: ["#B48A6A", "#FFFFFF"],
    aspect: "aspect-[347/437]",
    note: "For skincare, I plan pillars like application, objections and the story behind the product, then build each post to fit.",
    posts: feed("skincare", 9, SKINCARE_PILLARS),
  },
  {
    tag: ["Jewellery", "& leather"],
    name: "Slide Jewelry",
    about: "UGC I created for Slide Jewelry",
    tone: ["#3B2A22", "#FFFFFF"],
    aspect: "aspect-[347/437]",
    note: "For jewellery, I let each piece lead, then show the craft, the packaging and the person wearing it.",
    posts: feed("jewellery", 9),
  },
  {
    tag: ["Food", "& takeout"],
    name: "Niya’s Takeout",
    about: "Takeout kitchen in Merrillville, IN",
    tone: ["#E0479E", "#111111"],
    aspect: "aspect-[354/475]",
    note: "For Niya’s Takeout, I built the feed around menu drops, flash sales and the kitchen behind every plate.",
    posts: feed("niyas-takeout", 12),
  },
  {
    tag: ["Thrift", "& retail"],
    name: "ThriftyGirl",
    about: "Thrift shop",
    tone: ["#F6E9A8", "#3D2418"],
    aspect: "aspect-[347/437]",
    note: "For ThriftyGirl, I planned promotions, donation drives and seasonal finds, so every post has a job.",
    posts: feed("thriftygirl", 9, THRIFT_PILLARS),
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
          className={`relative flex h-[128px] w-[74px] cursor-pointer flex-col items-center px-1 pt-[38px] text-center transition-colors duration-500 [clip-path:polygon(22%_0,78%_0,100%_9%,100%_100%,0_100%,0_9%)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:h-[164px] sm:w-[112px] sm:px-2 sm:pt-[50px] md:h-[210px] md:w-[150px] md:pt-[62px] motion-reduce:transition-none ${
            active ? "bg-deep text-white" : "bg-white text-black hover:bg-[#FBF9F4]"
          }`}
        >
          {/* Black hairline following the tag's cut corners. The stroke is 2px
              and the clip-path hides its outer half, so 1px shows. */}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 size-full"
          >
            <polygon
              points="22,0 78,0 100,9 100,100 0,100 0,9"
              fill="none"
              stroke="#000"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          {/* Gold eyelet; the hole shows the cream behind */}
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-[13px] size-[16px] -translate-x-1/2 rounded-full border-[3px] border-gold bg-light shadow-[inset_0_1px_2px_rgb(0_0_0_/_0.25)] sm:top-[17px] sm:size-[20px] sm:border-[4px] md:top-[22px] md:size-[24px]"
          />
          <span className="font-body text-[6.5px] font-medium uppercase tracking-[0.14em] sm:text-[8px] sm:tracking-[0.18em] md:text-[10px]">
            Feeds for
          </span>
          <span className="mt-1.5 font-display text-[13px] leading-[1.15] sm:mt-2 sm:text-[16px] md:mt-3 md:text-[21px]">
            {lines[0]}
            <br />
            {lines[1]}
          </span>
          <span className="absolute inset-x-0 bottom-2.5 font-body text-[5.5px] font-medium uppercase tracking-[0.16em] sm:bottom-3 sm:text-[7px] sm:tracking-[0.22em] md:bottom-5 md:text-[9px]">
            Muse Method.
          </span>
        </button>
      </div>
    </div>
  );
};

const Arrow = ({ flip }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={`block size-6 fill-none stroke-current ${flip ? "rotate-180" : ""}`}>
    {/* Centred on 12 so the chevron sits in the middle of its box */}
    <path d="M15.5 5l-7 7 7 7" strokeWidth="2" strokeLinecap="square" />
  </svg>
);

const IndustryFeeds = () => {
  const [current, setCurrent] = useState(0);
  const [kicks, setKicks] = useState(0);
  const [plan, setPlan] = useState(true);
  const [open, setOpen] = useState(null);
  const phone = useRef(null);
  const screen = useRef(null);
  // Whether the phone has been seen, and which view the visitor wants
  // (the feed, unless they pick the plan)
  const seen = useRef(false);
  const wantPlan = useRef(false);
  const industry = industries[current];
  const hasPlan = Boolean(industry.posts[0].plan);
  const showPlan = plan && hasPlan;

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
    // Each feed starts at the top of its profile
    if (screen.current) screen.current.scrollTop = 0;
    // Show the new brand's plan for a moment, then flip it to the feed
    if (!wantPlan.current && seen.current && industries[next].posts[0].plan) {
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
      id="feeds"
      aria-labelledby="feeds-heading"
      className="relative scroll-mt-[var(--nav-h,0px)] overflow-hidden border-y border-black bg-white px-6 pb-28 text-black md:pb-36 lg:pb-section"
    >
      {/* The tags, hanging from the top edge */}
      <div className="mx-auto flex max-w-[760px] items-start justify-center gap-2 sm:gap-5 md:gap-8">
        {industries.map((item, i) => (
          <HangingTag
            key={item.name}
            lines={item.tag}
            cord={[70, 120, 90, 108][i]}
            phase={i * 2.1}
            active={i === current}
            kick={i === current ? kicks : 0}
            onSelect={() => choose(i)}
          />
        ))}
      </div>

      <div className="mx-auto mt-20 grid max-w-[1040px] items-center gap-16 lg:mt-24 lg:grid-cols-[1fr_320px] lg:gap-28">
        <Reveal>
          <h2 id="feeds-heading" className="max-w-[460px] type-h2">
            One method, a feed made for your world
          </h2>
          <p className="mt-12 max-w-[30rem] type-body">
            Choose a tag to see a feed I made. Where I mapped the content
            pillars first, the feed starts as that plan, then turns into the
            posts it became. Tap a post to see it up close.
          </p>

          <div aria-live="polite" className="mt-12 border-t border-dark/20 pt-10">
            <p className="type-label">
              {industry.tag.join(" ")}
            </p>
            <p className="mt-5 max-w-[30rem] type-tagline">{industry.note}</p>
          </div>

          <div className="mt-10 flex gap-3">
            <button
              type="button"
              aria-label="Previous industry"
              onClick={() => choose(current - 1)}
              className="grid size-14 cursor-pointer place-items-center border border-black text-black transition-colors duration-300 hover:border-deep hover:bg-deep hover:text-white motion-reduce:transition-none"
            >
              <Arrow />
            </button>
            <button
              type="button"
              aria-label="Next industry"
              onClick={() => choose(current + 1)}
              className="grid size-14 cursor-pointer place-items-center border border-black text-black transition-colors duration-300 hover:border-deep hover:bg-deep hover:text-white motion-reduce:transition-none"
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
              <div ref={screen} className="absolute inset-x-0 bottom-0 top-[44px] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <p className="px-4 text-center text-[13px] font-semibold">{industry.name}</p>
                <div className="mt-3 flex items-center gap-4 px-4">
                  <span
                    aria-hidden="true"
                    className="grid size-[62px] shrink-0 place-items-center rounded-full font-display text-[24px]"
                    style={{ background: industry.tone[0], color: industry.tone[1] }}
                  >
                    {industry.name[0]}
                  </span>
                  <div>
                    <p className="text-[12px] font-semibold">{industry.about}</p>
                    <p className="text-[11px] text-black">Feed by Muse Method</p>
                  </div>
                </div>
                <div aria-hidden="true" className="mt-4 grid grid-cols-2 gap-1.5 px-4 text-[11px] font-semibold">
                  <span className="rounded-md bg-[#0095F6] py-1.5 text-center text-white">Follow</span>
                  <span className="rounded-md bg-black/[0.06] py-1.5 text-center">Message</span>
                </div>
                <div aria-hidden="true" className="mt-3 flex justify-center border-b border-black/10">
                  <svg viewBox="0 0 24 24" className="mb-2 w-5 fill-none stroke-black">
                    <path d="M3 3h18v18H3zM9 3v18M15 3v18M3 9h18M3 15h18" strokeWidth="1.5" />
                  </svg>
                </div>

                <ul className="grid grid-cols-3 gap-[2px]">
                  {industry.posts.map((item, i) => {
                    const flipped = !showPlan;
                    return (
                      <li key={`${current}-${i}`} className={`relative ${industry.aspect} [perspective:700px]`}>
                        <div
                          className="relative size-full transition-transform duration-700 ease-brand [transform-style:preserve-3d] motion-reduce:transition-none"
                          style={{
                            transform: flipped ? "rotateY(180deg)" : "none",
                            transitionDelay: `${i * 80}ms`,
                          }}
                        >
                          {/* The plan: Amija's pillar tile for this post */}
                          {item.plan && (
                            <div
                              aria-hidden={flipped}
                              className="absolute inset-0 overflow-hidden bg-black/5 [backface-visibility:hidden]"
                            >
                              <Image src={item.plan} alt="" fill sizes="100px" className="object-cover" />
                            </div>
                          )}
                          {/* The feed: the real post */}
                          <button
                            type="button"
                            tabIndex={flipped ? 0 : -1}
                            aria-hidden={!flipped}
                            aria-label={item.pillar ? `Open the ${item.pillar.toLowerCase()} post` : `Open post ${i + 1}`}
                            onClick={() => setOpen(i)}
                            className="absolute inset-0 cursor-pointer overflow-hidden bg-black/10 [backface-visibility:hidden] [transform:rotateY(180deg)]"
                          >
                            <Image src={item.photo} alt="" fill sizes="100px" className="object-cover" />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
                <p aria-hidden="true" className="py-6 text-center text-[10px] text-black">
                  {industry.name}
                </p>
              </div>

              {/* One post, opened like Instagram */}
              <div
                aria-hidden={!post}
                className={`absolute inset-x-0 bottom-0 top-[44px] z-10 overflow-y-auto bg-white [scrollbar-width:none] [&::-webkit-scrollbar]:hidden transition-transform duration-500 ease-brand motion-reduce:transition-none ${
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
                        style={{ background: industry.tone[0], color: industry.tone[1] }}
                      >
                        {industry.name[0]}
                      </span>
                      <span className="text-[11px] font-semibold">{industry.name}</span>
                    </div>
                    <div className={`relative ${industry.aspect} bg-black/5`}>
                      <Image
                        src={post.photo}
                        alt={`${industry.name}: ${post.pillar ? `${post.pillar.toLowerCase()} post` : `post ${open + 1}`}`}
                        fill
                        sizes="280px"
                        className="object-cover"
                      />
                    </div>
                    <div aria-hidden="true" className="flex gap-3 px-3 pt-2.5">
                      <svg viewBox="0 0 24 24" className="w-5 fill-none stroke-black"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" strokeWidth="1.6" /></svg>
                      <svg viewBox="0 0 24 24" className="w-5 fill-none stroke-black"><path d="M20 12a8 8 0 1 1-3.2-6.4L20 4l-.8 4" strokeWidth="1.6" /></svg>
                      <svg viewBox="0 0 24 24" className="w-5 fill-none stroke-black"><path d="M21 3L10 14M21 3l-7 18-4-7-7-4z" strokeWidth="1.6" /></svg>
                    </div>
                    {post.pillar && (
                      <p className="px-3 pt-2 pb-6 text-[11px] leading-[1.5]">
                        <span className="font-semibold">Content pillar:</span> {post.pillar}
                      </p>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>

          {/* The plan or the feed (feeds without a plan show the feed) */}
          <div role="group" aria-label="Show" className="mt-6 grid grid-cols-2 border border-dark/40">
            {[
              ["The plan", true],
              ["The feed", false],
            ].map(([label, value]) => (
              <button
                key={label}
                type="button"
                disabled={value && !hasPlan}
                aria-pressed={showPlan === value}
                onClick={() => view(value)}
                className={`cursor-pointer py-3 font-body text-[11px] font-medium uppercase tracking-wider transition-colors duration-300 disabled:cursor-default disabled:text-black/35 motion-reduce:transition-none ${
                  showPlan === value ? "bg-deep text-white" : "hover:bg-white disabled:hover:bg-transparent"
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
