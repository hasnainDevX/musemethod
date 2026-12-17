"use client";

import { useEffect, useRef } from "react";

// Parallax inside a frame: the photo sits in a box taller than its frame
// (by `extra` of the frame's height above and below) and slides slower than
// the page as it scrolls, so it drifts inside the frame while the frame
// itself scrolls normally. Put it inside a positioned frame with
// overflow-hidden, with a fill Image as its child. Only runs while the frame
// is on screen; with reduced motion the photo stays still.

const Parallax = ({ children, extra = 0.15 }) => {
  const box = useRef(null);

  useEffect(() => {
    const el = box.current;
    const frame = el?.parentElement;
    if (!el || !frame || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let onScreen = false;

    const update = () => {
      const rect = frame.getBoundingClientRect();
      const vh = window.innerHeight;
      // -1 as the frame enters at the bottom, 1 as it leaves at the top
      const progress = Math.min(1, Math.max(-1, ((vh - rect.top) / (vh + rect.height)) * 2 - 1));
      el.style.transform = `translate3d(0, ${(progress * rect.height * extra).toFixed(1)}px, 0)`;
    };
    const request = () => {
      if (onScreen) update();
    };

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      request();
    });
    observer.observe(frame);
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    update();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, [extra]);

  return (
    <div
      ref={box}
      aria-hidden="true"
      className="absolute inset-x-0 will-change-transform"
      style={{ top: `${-extra * 100}%`, bottom: `${-extra * 100}%` }}
    >
      {children}
    </div>
  );
};

export default Parallax;
