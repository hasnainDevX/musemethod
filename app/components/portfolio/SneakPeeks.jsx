"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Button from "../Button";
import pouchMarble from "../../assets/work/leather-pouch-marble.jpg";
import necklace from "../../assets/work/necklace-pouch.jpg";
import pinkTube from "../../assets/work/pink-tube-claw-clip.jpg";
import lotion from "../../assets/work/body-lotion-flower.jpg";
import swimwear from "../../assets/work/sunscreen-swimwear.jpg";
import shampoo from "../../assets/work/palo-santo-shampoo.jpg";

// "Content Shoot Sneak Peeks", laid out like The Frosted Touch's (measured at
// 1366px): a centred 40px title, three 303x413 frames 36px apart, then a
// caps "More shoots" label over two arrows that move the row along one frame
// at a time. Ours mixes shoot-day clips with stills (one frame on phones).

const slides = [
  { video: "/videos/card-bts-courtyard-shoot.mp4", poster: "/videos/bts-courtyard-shoot-poster.jpg", alt: "Filming a model in a sunny courtyard on shoot day" },
  { src: "/videos/bts-archway-shoot-poster.jpg", alt: "A model posing under a stone archway on shoot day" },
  { video: "/videos/card-creator-kit-flatlay.mp4", poster: "/videos/creator-kit-flatlay-poster.jpg", alt: "Setting up a creator kit flatlay on green grass" },
  { src: pouchMarble, alt: "A leather pouch propped against white marble" },
  { src: necklace, alt: "A gold heart necklace spilling from a black velvet pouch" },
  { src: pinkTube, alt: "A pink tube, a claw clip and a crystal on a tan backdrop" },
  { src: lotion, alt: "A bottle of body lotion beside a pink daisy" },
  { src: swimwear, alt: "Sunscreen and sunglasses on a bright printed swimsuit" },
  { src: shampoo, alt: "A hand holding a coral shampoo tube against a linen curtain" },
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

const SneakPeeks = () => {
  const [start, setStart] = useState(0);
  // Frames in view: 3 from md up, 1 on phones
  const [perView, setPerView] = useState(3);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const update = () => setPerView(query.matches ? 3 : 1);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const last = slides.length - perView;
  const shown = Math.min(start, last);
  const go = (step) =>
    setStart(() => {
      const next = shown + step;
      if (next > last) return 0;
      if (next < 0) return last;
      return next;
    });

  return (
    <section
      aria-labelledby="peeks-heading"
      className="overflow-hidden bg-white px-5 pt-16 pb-20 text-center text-dark lg:pt-[77px] lg:pb-[100px]"
    >
      <h2
        id="peeks-heading"
        className="font-display text-[34px] font-normal leading-[1.1] tracking-[-0.03em] lg:text-[40px]"
      >
        Sneak Peeks From Shoot Day
      </h2>

      <div className="mx-auto mt-10 max-w-[981px] overflow-hidden [--gap:16px] md:[--gap:36px] lg:mt-[37px]">
        <ul
          className="flex gap-(--gap) transition-transform duration-700 ease-[cubic-bezier(0.2,0.6,0.2,1)] motion-reduce:transition-none"
          style={{ transform: `translateX(calc(${-shown} * (100% + var(--gap)) / ${perView}))` }}
        >
          {slides.map((slide, i) => {
            const inView = i >= shown && i < shown + perView;
            return (
              <li
                key={slide.alt}
                aria-hidden={!inView || undefined}
                className="relative aspect-[303/413] w-full shrink-0 overflow-hidden bg-light md:w-[calc((100%-2*var(--gap))/3)]"
              >
                {slide.video ? (
                  <video
                    src={slide.video}
                    poster={slide.poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label={slide.alt}
                    className="absolute inset-0 size-full object-cover"
                  />
                ) : (
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    sizes="(min-width: 768px) 303px, 90vw"
                    className="object-cover"
                  />
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <p className="mt-12 font-body text-[13px] font-normal uppercase tracking-[0.12em] lg:mt-[49px] lg:text-[14px]">
        More shoots
      </p>
      <div className="mt-1 flex justify-center gap-1">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous photos"
          className="grid size-11 cursor-pointer place-items-center transition-colors duration-300 hover:text-gold motion-reduce:transition-none"
        >
          <Arrow />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next photos"
          className="grid size-11 cursor-pointer place-items-center transition-colors duration-300 hover:text-gold motion-reduce:transition-none"
        >
          <Arrow flip />
        </button>
      </div>

      <Button href="/services#shoots" className="mt-6">
        Plan your own shoot day
      </Button>
    </section>
  );
};

export default SneakPeeks;
