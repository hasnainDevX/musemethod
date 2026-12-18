"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import mildredCover from "../../assets/clients/mildred-brand-strategy-cover.jpg";
import niyaPortal from "../../assets/clients/niyas-takeout-client-portal.jpg";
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
// cover of Mildred Estrada's brand strategy deck and the Notion client portal
// she built for Niya's Takeout. The deck is a 16:9 slide on the same cream as
// the site, so it is shown whole ("contain") on cream; the portal fills its
// frame. More projects go in here as clients say yes.

const INSTAGRAM = "https://www.instagram.com/musemethod.agency/";

const projects = [
  {
    name: "Mildred Estrada",
    line: "A brand strategy for a model and creator: her brand overview, an audit of her visual identity, the audience she speaks to and a content direction that keeps her authentic.",
    link: "See more of my work",
    photo: mildredCover,
    alt: "Cover of the brand strategy deck Amija Wento made for Mildred Estrada, with a tablet showing her Instagram feed",
    contain: true,
  },
  {
    name: "Niya’s Takeout",
    line: "A content strategy, a 30-day content calendar and a Notion client portal for a takeout kitchen in Merrillville, Indiana. Niya sends her footage, and I hand it back edited and ready to post.",
    link: "See more of my work",
    photo: niyaPortal,
    alt: "The Niya’s Takeout client portal in Notion, with file folders and a feed mock-up",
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
          className="relative hidden h-[80vh] overflow-hidden border border-dark bg-dark lg:sticky lg:self-start lg:top-[calc(var(--nav-h,0px)_+_20px)] lg:block"
        >
          {/* next/image's fill needs a relative or absolute parent, so the
              photos sit in their own box inside the sticky one */}
          <div className="absolute inset-0">
            {projects.map((project, i) => (
              <div
                key={i}
                className={`absolute inset-0 transition-opacity duration-700 ease-[cubic-bezier(0.2,0.6,0.2,1)] motion-reduce:transition-none ${
                  project.contain ? "bg-[#F2ECE0]" : ""
                } ${i === active ? "opacity-100" : "opacity-0"}`}
              >
                <Image
                  src={project.photo}
                  alt=""
                  fill
                  sizes="672px"
                  className={project.contain ? "object-contain" : "object-cover object-top"}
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
                className={`relative mb-8 overflow-hidden border border-dark lg:hidden ${
                  project.contain ? "aspect-[16/9] bg-[#F2ECE0]" : "aspect-[672/614] bg-dark"
                }`}
              >
                <Image
                  src={project.photo}
                  alt={project.alt}
                  fill
                  sizes="(min-width: 640px) 600px, 90vw"
                  className={project.contain ? "object-contain" : "object-cover object-top"}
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
