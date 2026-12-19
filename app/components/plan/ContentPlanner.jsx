"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Button from "../Button";
import Reveal from "../Reveal";
import Parallax from "../Parallax";
import ShareDialog from "./ShareDialog";
import PlanSheet from "./PlanSheet";
import PlanToFeed from "./PlanToFeed";
import paper from "../../assets/textures/paper-fibre.jpeg";
import weave from "../../assets/textures/canvas.png";
import necklace from "../../assets/work/necklace-pouch.jpg";
import bracelet from "../../assets/work/leather-pouch-bracelet.jpg";
import pouchMarble from "../../assets/work/leather-pouch-marble.jpg";
import pouchSunlight from "../../assets/work/leather-pouch-sunlight.jpg";
import { stock, unsplashLoader } from "../../lib/unsplash";
import {
  STAGES,
  INDUSTRIES,
  GOALS,
  FREQUENCIES,
  DAY_NAMES,
  addDays,
  buildPlan,
  nextMonday,
  stageOf,
  toICS,
} from "../../lib/contentPlan";

// The free four-week content plan (/plan).
// 1. Hero, one screen tall, like the portfolio's closing panel: a work photo
//    in a rounded panel under a black wash, the title in capitals and the
//    choices as one sentence on it, each pick an italic word in a square
//    gold box with a real <select> over it. Parallax in two layers as the
//    page scrolls: the photo drifts inside the panel (Parallax, a third of
//    the panel's height each way) and the words sink and fade.
// 2. On cream paper: the month. Posts per funnel stage, then the four weeks
//    side by side, each under a photo from the chosen industry, a post
//    per row: day, format, title, stage. The ideas themselves go in the PDF
//    and calendar file. Below, the three ways to keep it.
// 3. From plan to feed (PlanToFeed): one of Amija's real plans over the
//    feed it became, with a handle to drag between them.
// 4. Two photos with a woven oxblood box over them (avispastudios), the
//    call to book: content being shot.
// The fashion weeks use Amija's own leather and jewellery shoot (the same
// shoot as her jewellery feed on the portfolio). The other weeks and the
// closing photo are Unsplash stock (lib/unsplash.js), picked for the brand's
// warm neutrals; the hero keeps Amija's necklace shot. The
// one clip, by the closing photo, is from Pexels (free licence, no credit
// needed): Artem Podrez's dropper bottle, pexels.com/video/6801666. It is
// cut to play forward then back, and its wall is widened on the left so the
// bottle sits in the half the oxblood box leaves clear.
// Draft copy, for the final copy pass.

const SENTENCE_INDUSTRY = {
  beauty: "beauty & skincare",
  fashion: "fashion & jewellery",
  lifestyle: "lifestyle or café",
  salons: "salon or studio",
};
const SENTENCE_GOAL = {
  discover: "be discovered",
  trust: "build trust",
  book: "fill my bookings",
};
const NUMBER_WORDS = { 3: "three", 4: "four", 5: "five" };
const WEEK_WORDS = ["one", "two", "three", "four"];

// A photo over each week, from the chosen industry: an Unsplash id, or one
// of Amija's own photos
const WEEK_PHOTOS = {
  // amber dropper in hard light, a serum in hand, shimmer lid, retinol among palms
  beauty: ["photo-1690200186710-44321b417257", "photo-1706419972358-028e2c713133", "photo-1633276115947-8d35f394a309", "photo-1768254636839-9a2d2619c861"],
  // Amija's shoot: a pouch and bracelet, the necklace, the pouch on marble and in late sun
  fashion: [bracelet, necklace, pouchMarble, pouchSunlight],
  // latte in window light, candle and diffuser, a barista's cup, amber candles
  lifestyle: ["photo-1767426960117-34b1930b9860", "photo-1636714528228-f469eefb3eef", "photo-1770123024506-e24e3e55db31", "photo-1572726729207-a78d6feb18d7"],
  // a warm salon floor, a manicure, curls being set, lilac nails on oxblood
  salons: ["photo-1706629504952-ab5e50f5c179", "photo-1690749138086-7422f71dc159", "photo-1629397685944-7073f5589754", "photo-1633955726992-2b7c0d2d2a69"],
};

// The call to book: a phone shooting a flat lay, then a bottle set on a plinth
const CTA_PHOTO = stock("photo-1606987481980-f8029d617991");
const CTA_CLIP = { src: "/videos/card-dropper-plinth.mp4", poster: "/videos/card-dropper-plinth.jpg" };

// The coming Monday on the visitor's own clock (null while the page is
// drawn on the server, so the plan shows days first, then dates)
const noSubscribe = () => () => {};
const mondayKey = () => {
  const d = nextMonday(new Date());
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
};
const useStartMonday = () => {
  const key = useSyncExternalStore(noSubscribe, mondayKey, () => null);
  return useMemo(() => {
    if (!key) return null;
    const [y, m, d] = key.split("-").map(Number);
    return new Date(y, m, d);
  }, [key]);
};

const dayMonth = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" });
const dayOnly = new Intl.DateTimeFormat("en-GB", { day: "numeric" });

// Paper texture under a wash of the band's colour
const Paper = ({ wash }) => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
    <Image src={paper} alt="" fill sizes="100vw" className="object-cover" />
    <div className={`absolute inset-0 ${wash}`} />
  </div>
);

// A photo (stock, or one of Amija's own), or a muted looping clip, with the brand's cream inset frame
// (className sets its position). Both are decorative, so screen readers skip them.
const Framed = ({ src, video, sizes, className = "relative", inset = "inset-3" }) => (
  <div className={`overflow-hidden ${className}`}>
    {video ? (
      <video
        src={video.src}
        poster={video.poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="absolute inset-0 size-full object-cover object-right"
      />
    ) : (
      <Image
        loader={typeof src === "string" ? unsplashLoader : undefined}
        src={src}
        alt=""
        fill
        sizes={sizes}
        className="object-cover"
      />
    )}
    <div aria-hidden="true" className={`absolute border border-light/75 ${inset}`} />
  </div>
);

// A stage's colour mark: a small square with a hairline edge, so the pale
// Discover colour still shows on cream
const Swatch = ({ color }) => (
  <span aria-hidden="true" className="size-2.5 shrink-0 ring-1 ring-dark/25" style={{ background: color }} />
);

// A pick in the sentence: the word as text (so it sizes to fit), with an
// invisible native select over it, so it works by tap, click and keyboard
const Pick = ({ label, value, onChange, options }) => (
  <span className="relative my-[0.1em] inline-block whitespace-nowrap border border-gold py-[0.12em] pl-[0.5em] pr-[1.25em] leading-[1.35] italic text-light transition-colors duration-300 hover:bg-black/25 has-[select:focus-visible]:outline-2 has-[select:focus-visible]:outline-offset-4 has-[select:focus-visible]:outline-light motion-reduce:transition-none">
    {options.find((o) => String(o.value) === String(value))?.label}
    <svg aria-hidden="true" viewBox="0 0 12 8" className="absolute right-[0.45em] top-1/2 w-[0.4em] -translate-y-1/2 fill-none stroke-gold">
      <path d="M1 1.5l5 5 5-5" strokeWidth="1.4" />
    </svg>
    <select
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="absolute inset-0 size-full cursor-pointer appearance-none text-dark opacity-0"
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  </span>
);

// The hero's words: as the page scrolls past the hero they sink at a third
// of the scroll speed and fade out, so they part from the photo behind them
const useHeroDrift = () => {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const frame = el.parentElement;
    const update = () => {
      const height = frame.offsetHeight;
      const scrolled = Math.min(window.scrollY, height);
      el.style.transform = `translate3d(0, ${(scrolled * 0.33).toFixed(1)}px, 0)`;
      el.style.opacity = String(Math.max(0, 1 - scrolled / (height * 0.75)).toFixed(3));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return ref;
};

const download = (blob, name) => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

const ContentPlanner = () => {
  const [industry, setIndustry] = useState("beauty");
  const [goal, setGoal] = useState("discover");
  const [perWeek, setPerWeek] = useState(4);
  const [sharing, setSharing] = useState(false);
  const start = useStartMonday();

  const plan = useMemo(() => buildPlan({ industry, goal, perWeek, start }), [industry, goal, perWeek, start]);
  const choice = `${industry}-${goal}-${perWeek}`;
  const heroWords = useHeroDrift();
  const photos = WEEK_PHOTOS[plan.industry.id].map((photo) => (typeof photo === "string" ? stock(photo) : photo));

  const addToCalendar = () =>
    download(new Blob([toICS(plan)], { type: "text/calendar;charset=utf-8" }), "muse-method-content-plan.ics");

  return (
    <>
      {/* 1. Hero: a photo panel, one screen tall, the sentence on it */}
      <section aria-labelledby="plan-heading" className="bg-white px-4 py-4 md:py-6 lg:px-16">
        <div className="relative isolate mx-auto flex h-[calc(100svh-65px-var(--announce,27px)-32px)] min-h-[540px] max-w-[1260px] flex-col items-center justify-center overflow-hidden rounded-3xl bg-dark px-6 text-center text-light md:h-[calc(100svh-58px-var(--announce,27px)-48px)]">
          <Parallax extra={0.3}>
            <Image src={necklace} alt="" fill preload sizes="(min-width: 1352px) 1260px, 100vw" className="object-cover" />
          </Parallax>
          <div aria-hidden="true" className="absolute inset-0 bg-black/50" />

          <div ref={heroWords} className="relative flex flex-col items-center will-change-transform">
            <p className="type-label">A free content plan</p>
            <h1 id="plan-heading" className="mt-6 max-w-[900px] text-balance type-display uppercase">
              Plan your next four weeks
            </h1>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-10 max-w-[620px] type-h3 leading-[1.8] max-md:text-balance md:mt-12"
            >
              <span className="md:block">
                I run a{" "}
                <Pick
                  label="Your business"
                  value={industry}
                  onChange={setIndustry}
                  options={INDUSTRIES.map((i) => ({ value: i.id, label: SENTENCE_INDUSTRY[i.id] }))}
                />{" "}
                business.
              </span>{" "}
              <span className="md:block">
                This month I want to{" "}
                <Pick
                  label="Your goal"
                  value={goal}
                  onChange={setGoal}
                  options={GOALS.map((g) => ({ value: g.id, label: SENTENCE_GOAL[g.id] }))}
                />
                ,
              </span>{" "}
              <span className="md:block">
                posting{" "}
                <Pick
                  label="Posts a week"
                  value={perWeek}
                  onChange={(v) => setPerWeek(Number(v))}
                  options={FREQUENCIES.map((n) => ({ value: n, label: NUMBER_WORDS[n] }))}
                />{" "}
                times a week.
              </span>
            </form>
          </div>
        </div>
      </section>

      {/* 2. The month */}
      <section
        aria-labelledby="month-heading"
        className="relative isolate border-y border-black px-6 section-y text-dark lg:px-[86px]"
      >
        <Paper wash="bg-light/75" />
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-col gap-14 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="type-label">
                {start ? `${dayMonth.format(start)} to ${dayMonth.format(addDays(start, 27))}` : "Starting on Monday"}
              </p>
              <h2 id="month-heading" className="mt-6 type-h2" aria-live="polite">
                Your month, <span className="italic text-deep">{plan.total} posts</span>
              </h2>
            </div>

            {/* How many posts each funnel stage gets */}
            <ul className="grid grid-cols-2 gap-x-14 gap-y-8 sm:grid-cols-4 lg:gap-x-16">
              {STAGES.map((stage) => (
                <li key={stage.id}>
                  <p className="flex items-center gap-2.5 type-label">
                    <Swatch color={stage.color} />
                    {stage.name}
                  </p>
                  <p className="mt-3 font-display text-[34px] leading-none">{plan.counts[stage.id]}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* The four weeks, side by side */}
          <ol key={choice} className="mt-20 grid gap-x-12 gap-y-20 md:grid-cols-2 lg:mt-24 xl:grid-cols-4">
            {plan.weeks.map((week, w) => (
              <li key={week.week}>
                <Framed
                  src={photos[w]}
                  sizes="(min-width: 1280px) 270px, (min-width: 768px) 45vw, 100vw"
                  className="relative aspect-[4/3] w-full motion-safe:animate-[plan-in_0.8s_cubic-bezier(0.22,1,0.36,1)_both]"
                />
                <div className="mt-8 border-b border-gold pb-5">
                  <h3 className="type-h3">Week {WEEK_WORDS[w]}</h3>
                  {week.start && (
                    <p className="mt-2 type-label text-dark/75">
                      {dayOnly.format(week.start)} to {dayMonth.format(addDays(week.start, 6))}
                    </p>
                  )}
                </div>
                <ul>
                  {week.posts.map((post, i) => {
                    const stage = stageOf(post.stage);
                    return (
                      <li
                        key={post.id}
                        className="border-b border-dark/15 py-7 motion-safe:animate-[plan-in_0.7s_cubic-bezier(0.22,1,0.36,1)_both]"
                        style={{ animationDelay: `${w * 70 + i * 45}ms` }}
                      >
                        <p className="flex items-center justify-between gap-3 type-label">
                          <span>
                            {DAY_NAMES[post.dayOfWeek]}
                            {post.date && ` ${dayOnly.format(post.date)}`}
                          </span>
                          <span className="text-dark/75">{post.format}</span>
                        </p>
                        <h4 className="mt-3 font-display text-[20px] leading-[1.3]">{post.title}</h4>
                        <p className="mt-4 flex items-center gap-2.5 type-label">
                          <Swatch color={stage.color} />
                          {stage.name}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ol>

          {/* Keep it: calendar file, PDF, story card */}
          <div className="mt-24 flex flex-col items-center gap-9 text-center lg:mt-28">
            <p className="type-tagline">Keep it where you&apos;ll see it</p>
            <div className="flex w-full flex-col justify-center gap-4 sm:w-auto sm:flex-row">
              <Button onClick={addToCalendar} disabled={!start} className="disabled:cursor-wait disabled:opacity-60">
                Add to my calendar
              </Button>
              <Button onClick={() => window.print()}>Save as PDF</Button>
              <Button onClick={() => setSharing(true)}>Share as a story</Button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. A real plan and the feed it became */}
      <PlanToFeed />

      {/* 4. Two photos, a woven oxblood box over them */}
      <section aria-labelledby="plan-cta-heading" className="relative isolate bg-white px-6 section-y">
        <div className="relative mx-auto max-w-[1200px]">
          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            <Framed src={CTA_PHOTO} sizes="(min-width: 1280px) 590px, 50vw" className="relative aspect-[4/5] lg:aspect-[6/5]" inset="inset-3 lg:inset-5" />
            <Framed video={CTA_CLIP} className="relative aspect-[4/5] lg:aspect-[6/5]" inset="inset-3 lg:inset-5" />
          </div>
          <Reveal className="relative isolate mx-auto -mt-24 w-[calc(100%-16px)] max-w-[600px] px-5 py-16 text-center text-light sm:px-16 md:-mt-40 lg:absolute lg:left-1/2 lg:top-1/2 lg:mt-0 lg:w-full lg:-translate-x-1/2 lg:-translate-y-1/2 lg:px-20 lg:py-[88px]">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-deep">
              <Image src={weave} alt="" fill sizes="600px" className="object-cover contrast-[2.2] mix-blend-multiply" />
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute inset-3 border border-gold/60" />
            <h2 id="plan-cta-heading" className="type-h2">
              Rather I made them <span className="italic">for you?</span>
            </h2>
            <Button href="/booking" tone="dark" className="mt-10">
              Book a discovery call
            </Button>
          </Reveal>
        </div>
      </section>

      {sharing && <ShareDialog plan={plan} onClose={() => setSharing(false)} />}
      {start && createPortal(<PlanSheet plan={plan} />, document.body)}
    </>
  );
};

export default ContentPlanner;
