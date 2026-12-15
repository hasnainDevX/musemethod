"use client";

import { useState } from "react";
import Image from "next/image";
import Button from "./Button";

// Testimonials, laid out like Serié Beauty's "Client Love" (measured at
// 1366px): a 612px window onto a photo fixed to the viewport under a 15% wash,
// and a centred 856px white box with a 1px rule: heading, a fixed-height quote
// area so the box never jumps, the client's name, and two arrow buttons.
// Slides crossfade.
//
// PLACEHOLDERS: Muse Method's guides have no client reviews yet. Replace these
// with real reviews from Amija's clients (quote + name, business) before launch.
// Never write invented quotes here.
const testimonials = [
  {
    quote:
      "[Testimonial 1] A real review from a Muse Method client goes here, in their own words.",
    name: "Client name, business",
  },
  {
    quote:
      "[Testimonial 2] A second client review, about the results or what it was like to work together.",
    name: "Client name, business",
  },
  {
    quote:
      "[Testimonial 3] A third client review, ideally from a different kind of business.",
    name: "Client name, business",
  },
];

const Arrow = ({ flip }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.25"
    className={`size-6 ${flip ? "rotate-180" : ""}`}
  >
    <path d="M20 12H4M10 6l-6 6 6 6" />
  </svg>
);

const Testimonials = () => {
  const [active, setActive] = useState(0);
  const count = testimonials.length;
  const go = (step) => setActive((i) => (i + step + count) % count);

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="relative isolate px-5 py-16 text-center [clip-path:inset(0)] md:py-[112px]"
    >
      {/* Photo fixed to the viewport; the clip-path makes the section a window */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
        <Image
          src="/videos/amija-desk-working-poster.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-dark/15" />

      <div className="mx-auto max-w-[856px] border border-dark/60 bg-white px-6 pt-[59px] pb-8 md:px-20">
        <h2
          id="testimonials-heading"
          className="font-display text-[38px] font-normal leading-[1.25] tracking-[-0.02em] text-dark"
        >
          Client <em className="italic">Love</em>
        </h2>

        {/* All slides share one grid cell, so the box keeps the tallest height */}
        <div aria-live="polite" className="grid">
          {testimonials.map((t, i) => (
            <figure
              key={t.quote}
              aria-hidden={i !== active}
              className={`col-start-1 row-start-1 transition-opacity duration-700 motion-reduce:transition-none ${
                i === active ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <blockquote className="mx-auto flex min-h-[158px] max-w-[660px] items-center justify-center font-body text-[16px] font-normal leading-[1.75] text-dark">
                <p>{t.quote}</p>
              </blockquote>
              <figcaption className="mt-[23px] font-body text-[12px] font-medium uppercase leading-[1.5] tracking-[0.14em] text-dark">
                {t.name}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-1 flex justify-center gap-1 text-dark">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className="grid size-11 cursor-pointer place-items-center transition-colors duration-300 hover:text-gold motion-reduce:transition-none"
          >
            <Arrow />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className="grid size-11 cursor-pointer place-items-center transition-colors duration-300 hover:text-gold motion-reduce:transition-none"
          >
            <Arrow flip />
          </button>
        </div>

        <Button href="/#inquire" className="mt-6">
          Start your own story
        </Button>
      </div>
    </section>
  );
};

export default Testimonials;
