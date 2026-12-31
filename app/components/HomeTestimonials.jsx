"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Branch } from "./Ornaments";
import paper from "../assets/textures/texture2.png";
import { testimonials } from "../lib/testimonials";

// Client words on Home only (his ask, 28 Dec 2026): oxblood with
// handmade paper showing through (31 Dec 2026, was linen), one quote at a time in the middle and a simple
// arrow on each side. The paper photo is pale, so it is brought to mid grey
// first: overlaid like that, the fibres show and the red stays the brand's.
// About and Services keep the white box over a photo (Testimonials.jsx).

const ARROW =
  "grid size-11 shrink-0 cursor-pointer place-items-center transition-colors duration-300 hover:text-gold focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none";

const Arrow = ({ flip }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.25"
    className={`size-7 lg:size-8 ${flip ? "rotate-180" : ""}`}
  >
    <path d="M21 12H3M9 6l-6 6 6 6" />
  </svg>
);

const HomeTestimonials = () => {
  const [active, setActive] = useState(0);
  const count = testimonials.length;
  const go = (step) => setActive((i) => (i + step + count) % count);

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="relative isolate overflow-hidden bg-deep px-3 section-y text-center text-white sm:px-6 lg:px-16"
    >
      <Image
        src={paper}
        quality={75}
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none -z-20 object-cover opacity-60 mix-blend-overlay [filter:grayscale(1)_brightness(0.52)_contrast(6)]"
      />

      {/* A gold olive branch rising from one corner and another hanging from
          the opposite one, clear of the words and arrows */}
      <Branch className="absolute bottom-0 left-0 -z-10 w-[80px] sm:w-[140px] lg:left-[2vw] lg:w-[218px]" />
      <Branch className="absolute top-0 right-0 -z-10 w-[80px] rotate-180 sm:w-[140px] lg:right-[2vw] lg:w-[218px]" />

      <h2 id="testimonials-heading" className="type-h2">
        Client Love
      </h2>

      <div className="mx-auto mt-12 flex max-w-[1180px] items-center justify-between gap-1 sm:gap-8 lg:mt-14">
        <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className={ARROW}>
          <Arrow />
        </button>

        {/* All quotes share one grid cell, so the height never jumps. The old
            quote is gone before the next one shows, so they never overlap. */}
        <div aria-live="polite" className="grid max-w-[760px] items-center">
          {testimonials.map((t, i) => (
            <figure
              key={t.name}
              aria-hidden={i !== active}
              className={`col-start-1 row-start-1 transition-opacity ease-brand motion-reduce:transition-none ${
                i === active ? "opacity-100 delay-200 duration-700" : "pointer-events-none opacity-0 duration-200"
              }`}
            >
              <blockquote className="type-quote">
                <p>&ldquo;{t.quote}&rdquo;</p>
              </blockquote>
              <figcaption className="mt-8 type-label">{t.name}</figcaption>
            </figure>
          ))}
        </div>

        <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className={ARROW}>
          <Arrow flip />
        </button>
      </div>

      <Link
        href="/work"
        className="mt-12 inline-block border-b border-gold pb-1 type-label transition-colors duration-300 hover:text-gold motion-reduce:transition-none lg:mt-14"
      >
        See the work
      </Link>
    </section>
  );
};

export default HomeTestimonials;
