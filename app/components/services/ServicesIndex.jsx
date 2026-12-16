"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Button from "../Button";
import paper from "../../assets/textures/texture2.png";
import portrait from "../../assets/team/amija-portrait.jpg";
import swimwear from "../../assets/work/sunscreen-swimwear.jpg";
import marble from "../../assets/work/leather-pouch-marble.jpg";

// "Pick your starting point": the five offers as tall photo panels side by
// side on warm paper. One panel stands open at a time, wide and bright, with
// a thin cream frame inset in it, its number, title, a "for when" line and a
// link down to that offer's row. The others close to narrow, darkened strips
// with their name running up the side. Hovering a strip (or clicking it, or
// tabbing to it) slides it open; the photo inside eases in a little. Built
// from the expanding-panel services lists in Awwwards and Framer galleries,
// with the brand's own moves: paper texture, Bodoni italic numbers, hairline
// titles, the double frame. Below 1024px the panels stack and open on tap.
// Draft copy, for the final copy pass.

const items = [
  {
    id: "management",
    title: "Social Media Management",
    line: "for when you want it all taken care of",
    photo: portrait,
    alt: "Amija Wento in a white tee, holding her phone",
    focus: "object-[50%_8%]",
  },
  {
    id: "content",
    title: "Done-For-You Content",
    line: "for when you need posts ready to go",
    photo: swimwear,
    alt: "Sunscreen and sunglasses on a bright printed swimsuit",
    focus: "object-center",
  },
  {
    id: "shoots",
    title: "Content Shoots + UGC",
    line: "for when your feed needs fresh photos",
    photo: "/videos/bts-archway-shoot-poster.jpg",
    alt: "Filming a model under a sunlit stone archway on shoot day",
    focus: "object-[50%_55%]",
  },
  {
    id: "strategy",
    title: "Content + Brand Strategy",
    line: "for when you need a clear plan",
    photo: "/videos/amija-desk-working-poster.jpg",
    alt: "Amija's desk by the window, laptop open, ready to plan",
    focus: "object-[50%_60%]",
  },
  {
    id: "audits",
    title: "Audits + Consulting Calls",
    line: "for when you want a first step",
    photo: marble,
    alt: "A leather pouch resting on white marble",
    focus: "object-center",
  },
];

const EASE = "ease-[cubic-bezier(0.2,0.6,0.2,1)]";

const ServicesIndex = () => {
  const [active, setActive] = useState(0);

  // Hover opens a strip only once the pointer rests on it for a moment, so
  // sweeping across the strips (or strips sliding under a still pointer)
  // doesn't flick them open one after another.
  const hoverTimer = useRef(null);
  const hoverOpen = (i) => {
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setActive(i), 140);
  };
  const hoverCancel = () => clearTimeout(hoverTimer.current);
  useEffect(() => () => clearTimeout(hoverTimer.current), []);

  return (
    <section
      aria-labelledby="services-index-heading"
      className="relative isolate overflow-hidden bg-light px-6 section-y text-dark"
    >
      {/* Warm paper texture behind everything */}
      <Image
        src={paper}
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none -z-10 object-cover"
      />

      <div className="mx-auto max-w-[1140px]">
        <header className="text-center">
          <p className="flex items-center justify-center gap-4 type-label text-dark-muted">
            <span aria-hidden="true" className="h-px w-10 bg-gold" />
            Five ways to work together
            <span aria-hidden="true" className="h-px w-10 bg-gold" />
          </p>
          <h2
            id="services-index-heading"
            className="mt-5 type-h2"
          >
            Pick your{" "}
            <span className="font-display font-normal italic text-deep">starting point</span>
          </h2>
        </header>

        <ol className="mt-14 flex flex-col gap-[10px] lg:mt-20 lg:h-[560px] lg:flex-row">
          {items.map((item, i) => {
            const open = i === active;
            return (
              <li
                key={item.id}
                onMouseEnter={() => hoverOpen(i)}
                onMouseLeave={hoverCancel}
                className={`group relative overflow-hidden bg-dark transition-[flex-grow,height] duration-700 motion-reduce:transition-none lg:h-auto lg:basis-0 ${EASE} ${
                  open ? "h-[380px] lg:grow-[5.5]" : "h-[84px] lg:grow"
                }`}
              >
                <Image
                  src={item.photo}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 640px, 100vw"
                  className={`object-cover transition-transform duration-[1400ms] motion-reduce:transition-none ${EASE} ${item.focus} ${
                    open ? "scale-[1.04]" : "scale-100"
                  }`}
                />

                {/* Closed: a dark wash. Open: shade only along the bottom. */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 bg-black/60 transition-opacity duration-700 motion-reduce:transition-none ${
                    open ? "opacity-0" : "opacity-100 group-hover:opacity-80"
                  }`}
                />
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 bg-linear-to-t from-black/70 via-black/15 to-transparent transition-opacity duration-700 motion-reduce:transition-none ${
                    open ? "opacity-100" : "opacity-0"
                  }`}
                />

                {/* The thin cream frame inset in the open panel */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-[14px] border border-light/55 transition-opacity duration-700 motion-reduce:transition-none ${
                    open ? "opacity-100 delay-200" : "opacity-0"
                  }`}
                />

                {/* Opens the panel by click, tap or keyboard */}
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`pick-${item.id}`}
                  onClick={() => { hoverCancel(); setActive(i); }}
                  onFocus={() => { hoverCancel(); setActive(i); }}
                  className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-light"
                >
                  <span className="sr-only">{item.title}</span>
                </button>

                {/* Closed label: number, and the name running up the strip */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 flex items-center gap-4 px-6 text-light transition-opacity duration-500 motion-reduce:transition-none lg:flex-col lg:items-center lg:justify-between lg:px-0 lg:py-8 ${
                    open ? "opacity-0" : "opacity-100 delay-300"
                  }`}
                >
                  <span className="font-display text-[20px] italic leading-none">0{i + 1}</span>
                  <span className="whitespace-nowrap type-label lg:rotate-180 lg:[writing-mode:vertical-rl]">
                    {item.title}
                  </span>
                </div>

                {/* Open content */}
                <div
                  id={`pick-${item.id}`}
                  inert={!open}
                  className={`absolute inset-x-0 bottom-0 z-20 px-8 pb-9 text-light transition-[opacity,translate] duration-700 motion-reduce:transition-none lg:min-w-[560px] lg:px-11 lg:pb-11 ${EASE} ${
                    open ? "translate-y-0 opacity-100 delay-200" : "pointer-events-none translate-y-3 opacity-0"
                  }`}
                >
                  <p className="flex items-center gap-3 font-display text-[20px] italic leading-none">
                    0{i + 1}
                    <span aria-hidden="true" className="h-px w-12 bg-gold" />
                    <span className="type-label not-italic text-light/80">
                      of 05
                    </span>
                  </p>
                  <h3 className="mt-4 type-h3">
                    {item.title}
                  </h3>
                  <p className="mt-3 type-tagline">
                    {item.line}
                  </p>
                  <a
                    href={`#${item.id}`}
                    className="mt-5 inline-flex items-center gap-2 border-b border-gold pb-1 type-label transition-colors duration-300 hover:border-light motion-reduce:transition-none"
                  >
                    See what&apos;s included
                    <span aria-hidden="true">↓</span>
                  </a>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-14 text-center lg:mt-20">
          <Button href="/booking">Help me find my fit</Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesIndex;
