"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import pouchSunlight from "../../assets/work/leather-pouch-sunlight.jpg";
import paloSanto from "../../assets/work/palo-santo-shampoo.jpg";
import necklacePouch from "../../assets/work/necklace-pouch.jpg";
import paper from "../../assets/textures/paper-fibre.jpeg";

// Selected projects, laid out like Clover Event Design's gallery list
// (measured at 1366x768): a 672px photo on the left, 80% of the screen tall,
// that stays pinned 77px from the top while the projects scroll past on the
// right in a 436px column, 71px away. As each project crosses the middle of
// the screen the pinned photo crossfades to that project's photo. Each
// project: a 40px serif title in capitals with a "+" joining two names
// (theirs pairs the couple, ours the brand and Muse Method), a 16px serif
// line, and a small spaced-capitals link with a thin underline, 34px below.
// Projects sit 35% of the screen height apart. On phones nothing pins: each
// project shows its own photo above its text.
//
// SAMPLE COPY: the clients and words below are made-up stand-ins so the page
// reads as finished. They are not real clients or real reviews. Swap in real
// names and words (with each client's OK) before the site goes live.

const INSTAGRAM = "https://www.instagram.com/musemethod.agency/";

const projects = [
  {
    name: "The Gilded Pouch",
    line: "A spring content shoot and a three-month plan for a small-batch leather goods label, built around the late light in her studio.",
    link: "See the story unfold",
    photo: pouchSunlight,
    alt: "A leather pouch and a beaded bracelet in late sunlight",
  },
  {
    name: "Wren Hair Atelier",
    line: "Monthly social media management for a two-chair salon, from booking-led reels to a calmer, warmer grid that feels like their space.",
    link: "See how it came together",
    photo: paloSanto,
    alt: "A hand holding a coral tube of palo santo shampoo",
  },
  {
    name: "Aster Lane Jewellery",
    line: "Brand strategy and done-for-you content for a fine jewellery line, ready in time for its holiday launch.",
    link: "See how it came together",
    photo: necklacePouch,
    alt: "A gold heart necklace spilling from a black velvet pouch",
  },
];

const PortfolioProjects = () => {
  const [active, setActive] = useState(0);
  const items = useRef([]);

  // The project whose text crosses the middle of the screen picks the photo.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number(entry.target.dataset.index));
        });
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    items.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      aria-labelledby="projects-heading"
      className="relative isolate border-y border-black bg-light px-6 section-y text-dark lg:px-[86px]"
    >
      {/* Paper texture under a cream wash, as in the client spotlight */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <Image src={paper} alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-light/70" />
      </div>

      <h2 id="projects-heading" className="sr-only">
        Selected projects
      </h2>

      <div className="mx-auto max-w-[1179px] lg:grid lg:grid-cols-[minmax(0,672fr)_minmax(0,436fr)] lg:gap-x-[71px]">
        {/* The pinned photo (large screens only) */}
        <div
          aria-hidden="true"
          className="relative hidden h-[80vh] overflow-hidden bg-dark lg:sticky lg:self-start lg:top-[calc(var(--nav-h,0px)_+_20px)] lg:block"
        >
          {/* next/image's fill needs a relative or absolute parent, so the
              photos sit in their own box inside the sticky one */}
          <div className="absolute inset-0">
            {projects.map((project, i) => (
              <Image
                key={i}
                src={project.photo}
                alt=""
                fill
                sizes="672px"
                className={`object-cover transition-opacity duration-700 ease-[cubic-bezier(0.2,0.6,0.2,1)] motion-reduce:transition-none ${
                  i === active ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
        </div>

        <ol className="flex flex-col gap-16 lg:gap-[35vh] lg:pt-[116px]">
          {projects.map((project, i) => (
            <li
              key={i}
              data-index={i}
              ref={(el) => {
                items.current[i] = el;
              }}
            >
              {/* Phones and tablets: each project carries its own photo */}
              <div className="relative mb-8 aspect-[672/614] overflow-hidden bg-dark lg:hidden">
                <Image
                  src={project.photo}
                  alt={project.alt}
                  fill
                  sizes="(min-width: 640px) 600px, 90vw"
                  className="object-cover"
                />
              </div>

              <h3 className="type-h3 uppercase">
                {project.name} + Muse Method
              </h3>
              <p className="mt-6 type-body">
                {project.line}
              </p>
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-[34px] inline-block border-b border-gold pb-1 type-label text-deep transition-colors duration-300 hover:border-deep motion-reduce:transition-none"
              >
                {project.link}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default PortfolioProjects;
