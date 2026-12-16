"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import pouchSunlight from "../../assets/work/leather-pouch-sunlight.jpg";
import paloSanto from "../../assets/work/palo-santo-shampoo.jpg";
import necklacePouch from "../../assets/work/necklace-pouch.jpg";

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
// PLACEHOLDERS: no client case studies yet. Replace the [bracketed] text and
// photos with real client projects (name, what we did, one real result)
// before launch. Never invent results here.

const INSTAGRAM = "https://www.instagram.com/musemethod.agency/";

const projects = [
  {
    name: "[Client name]",
    line: "[Content shoot + strategy for a beauty brand: one line on what we made together.]",
    link: "See the story unfold",
    photo: pouchSunlight,
    alt: "[Client photo] A leather pouch and a beaded bracelet in late sunlight",
  },
  {
    name: "[Client name]",
    line: "[Monthly social media management for a lifestyle brand: one line on what changed.]",
    link: "See how it came together",
    photo: paloSanto,
    alt: "[Client photo] A hand holding a coral tube of palo santo shampoo",
  },
  {
    name: "[Client name]",
    line: "[Brand strategy + done-for-you content for a fashion label: one line on the result.]",
    link: "See how it came together",
    photo: necklacePouch,
    alt: "[Client photo] A gold heart necklace spilling from a black velvet pouch",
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
      className="relative bg-light px-5 py-20 text-dark section-shadow lg:px-[86px] lg:py-[120px]"
    >
      <h2 id="projects-heading" className="sr-only">
        Selected projects
      </h2>

      <div className="mx-auto max-w-[1179px] lg:grid lg:grid-cols-[minmax(0,672fr)_minmax(0,436fr)] lg:gap-x-[71px]">
        {/* The pinned photo (large screens only) */}
        <div
          aria-hidden="true"
          className="relative hidden h-[80vh] overflow-hidden bg-dark lg:sticky lg:self-start lg:top-[calc(var(--nav-h,0px)_+_20px)] lg:block"
        >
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

              <h3 className="font-display text-[32px] font-normal uppercase leading-[1.2] tracking-[-0.03em] lg:text-[40px]">
                {project.name} + Muse Method
              </h3>
              <p className="mt-6 font-hairline text-[17px] font-light leading-[1.7]">
                {project.line}
              </p>
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-[34px] inline-block border-b border-gold pb-1 font-body text-[13px] font-normal uppercase tracking-[0.1em] text-deep transition-colors duration-300 hover:border-deep motion-reduce:transition-none"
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
