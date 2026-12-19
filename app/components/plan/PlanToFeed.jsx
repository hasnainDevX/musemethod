"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "../Reveal";
import planGrid from "../../assets/clients/skincare-plan.jpg";
import feedGrid from "../../assets/clients/skincare-feed.jpg";

// From plan to feed, on /plan between the month and the call to book: a real
// skincare plan of Amija's (nine content pillars) laid over the feed it
// became, with a gold handle to drag between the two. Her two mockups line up
// tile for tile (her Drive, 18 Dec 2026), so wherever the line sits, each
// post's pillar shows beside it. This is the before/after feed slider picked
// on 17 Dec, with a plan and its feed as the before and after.
// Drag the handle or anywhere on the grid (vertical swipes still scroll the
// page on phones), or focus the handle and use the arrow keys.
// Draft copy, for the final copy pass.

const clamp = (n) => Math.min(100, Math.max(0, n));

const PlanToFeed = () => {
  const [split, setSplit] = useState(50);
  const frame = useRef(null);
  const dragging = useRef(false);

  const moveTo = (clientX) => {
    const box = frame.current.getBoundingClientRect();
    setSplit(clamp(((clientX - box.left) / box.width) * 100));
  };

  const start = (e) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    moveTo(e.clientX);
  };
  const stop = () => {
    dragging.current = false;
  };

  const onKey = (e) => {
    const step = e.shiftKey ? 25 : 5;
    const next = { ArrowLeft: split - step, ArrowRight: split + step, Home: 0, End: 100 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setSplit(clamp(next));
  };

  const shown = Math.round(split);

  return (
    <section
      aria-labelledby="plan-feed-heading"
      className="relative border-b border-black bg-white px-6 section-y text-dark lg:px-[86px]"
    >
      <div className="mx-auto grid max-w-[1040px] items-center gap-16 lg:grid-cols-[1fr_440px] lg:gap-28">
        <Reveal>
          <p className="type-label text-dark-muted">From plan to feed</p>
          <h2 id="plan-feed-heading" className="mt-5 max-w-[460px] type-h2">
            Every post starts with a job to do
          </h2>
          <p className="mt-12 max-w-[30rem] type-body">
            This is a real plan I made for a skincare feed: nine content
            pillars, from how to apply it to the story behind the product.
            Drag across to see the post each pillar became. Your four weeks
            above start the same way.
          </p>
          <Link
            href="/portfolio#feeds"
            className="mt-10 inline-block border-b border-gold pb-1 type-label text-deep transition-colors duration-300 hover:border-deep motion-reduce:transition-none"
          >
            See more of my feeds
          </Link>
        </Reveal>

        <div className="mx-auto w-full max-w-[440px]">
          <div
            ref={frame}
            onPointerDown={start}
            onPointerMove={(e) => dragging.current && moveTo(e.clientX)}
            onPointerUp={stop}
            onPointerCancel={stop}
            className="relative aspect-[4/5] cursor-ew-resize touch-pan-y select-none overflow-hidden border border-dark"
          >
            {/* The feed underneath, the plan over it up to the line */}
            <Image
              src={feedGrid}
              alt="The skincare feed Amija made from this plan: nine posts in warm neutrals"
              fill
              sizes="(min-width: 1024px) 440px, 90vw"
              draggable={false}
              className="object-cover"
            />
            <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
              <Image
                src={planGrid}
                alt="Amija's plan for the same feed: nine content pillars, from aesthetic and testimonial to the story behind the product"
                fill
                sizes="(min-width: 1024px) 440px, 90vw"
                draggable={false}
                className="object-cover"
              />
            </div>

            {/* The line and its handle */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-px -translate-x-1/2 bg-gold" style={{ left: `${split}%` }} />
            <div
              role="slider"
              tabIndex={0}
              aria-label="Plan or feed"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={shown}
              aria-valuetext={`${shown}% plan, ${100 - shown}% feed`}
              onKeyDown={onKey}
              className="absolute top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[3px] border-gold bg-light text-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              style={{ left: `${split}%` }}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="w-5 fill-none stroke-current">
                <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" strokeWidth="1.4" />
              </svg>
            </div>
          </div>
          <p aria-hidden="true" className="mt-5 flex justify-between type-label">
            <span>The plan</span>
            <span>The feed</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default PlanToFeed;
