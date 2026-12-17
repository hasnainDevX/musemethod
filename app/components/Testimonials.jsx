"use client";

import { useState } from "react";
import Image from "next/image";
import Button from "./Button";

// Testimonials, laid out like Serié Beauty's "Client Love" (measured at
// 1366px): a 612px window onto a photo fixed to the viewport under a 15% wash,
// and a centred 856px white box with a 1px rule: heading, a fixed-height quote
// area so the box never jumps, the client's name, and two arrow buttons.
// Slides crossfade. tone="deep" (Home) sets the box in oxblood with cream
// type, a gold rule and the cream-bordered button; the photo window and the
// crossfade stay the same.
//
// SAMPLE COPY: the clients and words below are made-up stand-ins so the page
// reads as finished. They are not real clients or real reviews. Swap in real
// names and words (with each client's OK) before the site goes live.
const testimonials = [
  {
    quote:
      "Working with Amija felt like handing my brand to someone who already understood it. Our feed finally looks the way the studio feels when you walk in.",
    name: "Leah M., Olive & Amara Lash Studio",
  },
  {
    quote:
      "I used to dread posting. Now there is a plan for every week, the photos are beautiful, and I have my evenings back.",
    name: "Priya S., Maison Verelle Skincare",
  },
  {
    quote:
      "Shoot day was calm and easy, and we left with enough content for the whole season. Customers now mention our posts when they come in.",
    name: "Simone K., The Gilded Pouch",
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

const LOOKS = {
  light: { box: "border-dark/60 bg-white", text: "text-dark", button: "light" },
  deep: { box: "border-gold/60 bg-deep", text: "text-light", button: "dark" },
};

const Testimonials = ({ tone = "light" }) => {
  const look = LOOKS[tone];
  const [active, setActive] = useState(0);
  const count = testimonials.length;
  const go = (step) => setActive((i) => (i + step + count) % count);

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="relative isolate px-6 section-y text-center [clip-path:inset(0)]"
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
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/15" />

      <div className={`mx-auto max-w-[760px] border panel-pad ${look.box}`}>
        <h2
          id="testimonials-heading"
          className={`type-h2 ${look.text}`}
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
              <blockquote className={`mx-auto mt-7 flex min-h-[158px] max-w-[540px] items-center justify-center type-quote ${look.text}`}>
                <p>{t.quote}</p>
              </blockquote>
              <figcaption className={`mt-6 type-label ${look.text}`}>
                {t.name}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className={`mt-4 flex justify-center gap-1 ${look.text}`}>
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

        <Button href="/booking" tone={look.button} className="mt-8">
          Start your own story
        </Button>
      </div>
    </section>
  );
};

export default Testimonials;
