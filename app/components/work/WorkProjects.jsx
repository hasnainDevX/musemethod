"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import mildredFeed from "../../assets/clients/mildred-instagram-feed.jpg";
import niyaFeed from "../../assets/clients/niyas-takeout-feed-grid.jpg";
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
// Both projects are Amija's real client work (her Drive, 18 Dec 2026): the
// Instagram feed Amija audited for Mildred Estrada's brand strategy (shown
// whole, "contain", on white; it is Mildred's own feed) and the Instagram
// grid she planned for Niya's Takeout (pictures in place of the text-heavy
// deck cover and Notion portal, 24 Dec 2026). Titles are plain sentence-case
// serif; the old spaced capitals with "+ Muse Method" were hard to read. More projects go in here as clients say yes.

const INSTAGRAM = "https://www.instagram.com/musemethod.agency/";

const projects = [
  {
    name: "Mildred Estrada",
    line: "A brand strategy for a model and creator: her brand overview, an audit of her visual identity, the audience she speaks to and a content direction that keeps her authentic.",
    link: "See more of my work",
    photo: mildredFeed,
    alt: "Mildred Estrada's Instagram feed on a phone, from the visual identity audit in the brand strategy Amija Wento made for her",
    contain: true,
  },
  {
    name: "Niya’s Takeout",
    line: "A content strategy, a 30-day content calendar and a Notion client portal for a takeout kitchen in Merrillville, Indiana. Niya sends her footage, and I hand it back edited and ready to post.",
    link: "See more of my work",
    photo: niyaFeed,
    alt: "The Niya’s Takeout Instagram grid Amija Wento planned: trays of food, Niya in her kitchen and a flash sale post",
  },
];

const WorkProjects = () => {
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
      className="relative isolate border-y border-black bg-white px-6 section-y text-black lg:px-[86px]"
    >
      {/* Paper texture under a cream wash, as in the client spotlight */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <Image src={paper} quality={50} alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-white/80" />
      </div>

      <h2 id="projects-heading" className="sr-only">
        Selected projects
      </h2>

      <div className="mx-auto max-w-[1179px] lg:grid lg:grid-cols-[minmax(0,672fr)_minmax(0,436fr)] lg:gap-x-[71px]">
        {/* The pinned photo (large screens only) */}
        <div
          aria-hidden="true"
          className="relative hidden h-[80vh] overflow-hidden border border-dark bg-dark lg:sticky lg:self-start lg:top-[calc(var(--nav-h,0px)_+_20px)] lg:block"
        >
          {/* next/image's fill needs a relative or absolute parent, so the
              photos sit in their own box inside the sticky one */}
          <div className="absolute inset-0">
            {projects.map((project, i) => (
              <div
                key={i}
                className={`absolute inset-0 transition-opacity duration-700 ease-brand motion-reduce:transition-none ${
                  project.contain ? "bg-white" : ""
                } ${i === active ? "opacity-100" : "opacity-0"}`}
              >
                <Image
                  src={project.photo}
                  alt=""
                  fill
                  sizes="672px"
                  className={project.contain ? "object-contain py-6" : "object-cover object-top"}
                />
              </div>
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
              <div
                className={`relative mb-8 aspect-[672/614] overflow-hidden border border-dark lg:hidden ${
                  project.contain ? "bg-white" : "bg-dark"
                }`}
              >
                <Image
                  src={project.photo}
                  alt={project.alt}
                  fill
                  sizes="(min-width: 640px) 600px, 90vw"
                  className={project.contain ? "object-contain py-6" : "object-cover object-top"}
                />
              </div>

              <h3 className="type-h2">{project.name}</h3>
              <p className="mt-6 type-body">
                {project.line}
              </p>
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-[34px] inline-block border-b border-gold pb-1 type-label text-black transition-colors duration-300 hover:border-deep motion-reduce:transition-none"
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

export default WorkProjects;
