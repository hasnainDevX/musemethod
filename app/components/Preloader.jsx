"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import paper from "../assets/textures/paper-fibre.jpeg";
import logoMark from "../assets/brand/logo-mark.png";

// Home page preloader, three seconds on a full page load (not when coming
// back to Home from another page). On cream paper the gilded M draws up
// into view, the name rises in letter by letter and a gold hairline fills
// beneath it like a loading bar. Then two curtains lift, the paper first
// and the oxblood one a beat behind it, onto the hero video. The timing
// lives in CSS (globals.css, preloader-*), so it lifts on time even before
// the script runs; the script only holds the page still until both
// curtains are up and then takes the preloader out of the page.

let played = false;

const Letters = ({ text, start, className = "" }) =>
  [...text].map((ch, i) => (
    <span
      key={i}
      className={`preloader-letter inline-block ${className}`}
      style={{ animationDelay: `${(start + i * 0.05).toFixed(2)}s` }}
    >
      {ch}
    </span>
  ));

const Preloader = () => {
  const [show, setShow] = useState(() => !played);
  const root = useRef(null);

  useEffect(() => {
    played = true;
    const el = root.current;
    if (!el) return;
    const html = document.documentElement;
    const running = el.getAnimations({ subtree: true }).filter((a) => a.playState !== "finished");
    if (running.length) html.style.overflow = "hidden";

    let live = true;
    const done = () => {
      html.style.overflow = "";
      if (live) setShow(false);
    };
    Promise.all(running.map((a) => a.finished)).then(done, done);
    return () => {
      live = false;
      html.style.overflow = "";
    };
  }, []);

  if (!show) return null;

  return (
    <div ref={root} aria-hidden="true" className="fixed inset-0 z-[70] overflow-hidden">
      <div className="preloader-curtain-back absolute inset-0 bg-deep" />

      <div className="preloader-curtain absolute inset-0 isolate flex flex-col items-center justify-center px-6 text-black">
        <Image src={paper} quality={50} alt="" fill preload sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-white/80" />

        <div className="preloader-mark w-[76px] md:w-[96px]">
          <Image src={logoMark} alt="" preload sizes="96px" className="h-auto w-full" />
        </div>

        <p className="mt-9 overflow-hidden px-[0.08em] pb-[0.1em] font-display text-[42px] leading-none md:text-[64px]">
          <Letters text="Muse" start={0.55} />
          <span className="inline-block w-[0.28em]" />
          <Letters text="Method" start={0.8} className="italic text-black" />
        </p>

        <span className="mt-7 block h-px w-[min(280px,62vw)] bg-dark/15">
          <span className="preloader-line block h-full origin-left bg-gold" />
        </span>

        <p className="preloader-fade mt-6 type-label text-black">Social media management</p>
      </div>
    </div>
  );
};

export default Preloader;
