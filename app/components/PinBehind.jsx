"use client";

import { useEffect, useRef } from "react";

// Holds a section still once its bottom edge reaches the bottom of the
// screen, so the section after it slides up and covers it. Works for
// sections taller than the screen: the sticky offset is the screen height
// minus the section's height (never below zero), re-measured on resize.
// Wrap the pinned section and the one that covers it in a shared parent so
// the pin ends where the covering section ends.

const PinBehind = ({ children }) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const place = () => {
      el.style.top = `${Math.min(0, window.innerHeight - el.offsetHeight)}px`;
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(el);
    window.addEventListener("resize", place);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", place);
    };
  }, []);

  return (
    <div ref={ref} className="sticky">
      {children}
    </div>
  );
};

export default PinBehind;
