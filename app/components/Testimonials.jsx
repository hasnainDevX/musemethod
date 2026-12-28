"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "./Button";

const testimonials = [
  {
    quote:
      "She helped me look at my brand from a more strategic perspective while keeping authenticity at the center. I truly appreciated her ideas, communication, and willingness to collaborate.",
    name: "Mildred Estrada",
  },
  {
    quote:
      "She took my ideas and vision and turned them into something professional, organized, and easy to navigate. I truly appreciate the time, creativity, and attention to detail she put into making everything come together.",
    name: "Niya’s Takeout",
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

      <div className="mx-auto max-w-[900px] border border-black bg-white px-8 py-14 sm:px-14 lg:px-20">
        <h2
          id="testimonials-heading"
          className="type-h2 text-black"
        >
          Client Love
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
              <blockquote className="mx-auto mt-6 flex min-h-[112px] max-w-[680px] text-lg items-center justify-center text-black">
                <p>{t.quote}</p>
              </blockquote>
              <figcaption className="mt-6 type-label text-black">
                {t.name}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-4 flex justify-center gap-1 text-black">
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

        <Button href="/booking" className="max-sm:px-6 mt-6">
          Book a free discovery call
        </Button>
        <p className="mt-8">
          <Link
            href="/work"
            className="inline-block border-b border-gold pb-1 type-label text-black transition-colors duration-300 hover:border-deep motion-reduce:transition-none"
          >
            See the work
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Testimonials;
