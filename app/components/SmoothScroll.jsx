"use client";

import { useEffect } from "react";
import Lenis from "lenis";

// Smooth wheel scrolling, matched to Bottega Gelato's (GSAP ScrollSmoother
// set to smooth: 1 with an "expo" ease, touch left native): each turn of the
// wheel glides to its stop over one second, easing out. Done with Lenis,
// which smooths the real page scroll rather than moving the page inside a
// fixed wrapper as ScrollSmoother does, so the sticky sections, the pinned
// nav bar and the scroll-linked effects keep working.
// - Touch screens scroll natively, as on the reference.
// - With reduced motion turned on, Lenis scrolls 1:1 (its default).
// - Boxes that scroll on their own (the Instagram feed's pop-ups) keep their
//   own native scroll, and the phone menu is marked data-lenis-prevent.
// - In-page links (#booking-form, the services index, the FAQ link) glide
//   the same way, to the section's scroll-margin, as on the reference.
// - Clicking through to another page stops any glide still running.

const expoOut = (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

const SmoothScroll = () => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1,
      easing: expoOut,
      autoRaf: true,
      anchors: true,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
    });
    return () => lenis.destroy();
  }, []);

  return null;
};

export default SmoothScroll;
