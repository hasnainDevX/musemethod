"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

// Every muted looping clip on the site. The still (poster) is a normal
// optimised image, so it shows at once and only loads near the screen; the
// clip itself is fetched when it comes within 200px of the screen, plays
// while it is visible and pauses when it leaves. `eager` is for a page's
// opening clip: its still loads first of all, and the clip waits until the
// page has finished loading. Visitors who ask for reduced motion or data
// saving keep the still.
//
// `wideSrc` is a landscape cut of the same clip, for screens at least 3:2 wide,
// so a tall clip is never stretched soft across a desktop (Home's hero).
//
// Put it inside a positioned box; `className` goes on both layers. `label`
// describes the clip (empty for decoration).
const LAYER = "absolute inset-0 size-full object-cover";

const LazyVideo = ({ src, wideSrc, poster, label = "", sizes = "100vw", eager = false, className = "" }) => {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData) return;

    let observer;
    const start = () => {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) {
            video.pause();
            return;
          }
          if (!video.getAttribute("src")) video.src = wideSrc && window.matchMedia("(min-aspect-ratio: 3/2)").matches ? wideSrc : src;
          // Refused autoplay (low power mode) simply leaves the still
          video.play().catch(() => {});
        },
        { rootMargin: "200px" }
      );
      observer.observe(video);
    };

    if (eager && document.readyState !== "complete") window.addEventListener("load", start, { once: true });
    else start();
    return () => {
      window.removeEventListener("load", start);
      observer?.disconnect();
    };
  }, [src, wideSrc, eager]);

  return (
    <>
      <Image src={poster} alt={label} fill preload={eager} sizes={sizes} className={`${LAYER} ${className}`} />
      <video ref={ref} muted loop playsInline preload="none" aria-hidden="true" className={`${LAYER} ${className}`} />
    </>
  );
};

export default LazyVideo;
