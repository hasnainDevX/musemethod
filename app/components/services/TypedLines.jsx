"use client";

import { useEffect, useRef, useState } from "react";

// Types a short centred list one line after another once it is on screen,
// with a blinking caret, as on Just Psalm Agency's "what we bring" list.
// Each line's full text holds its space (invisibly), so nothing shifts while
// it types. Screen readers get the full text at once; reduced-motion users
// see it straight away.
//
// `lines` is an array of lines; each line is an array of { text, italic }.

const SPEED = 55; // ms per character

const Segments = ({ segments, upTo }) => {
  let left = upTo;
  return segments.map((seg, i) => {
    const shown = seg.text.slice(0, Math.max(0, left));
    left -= seg.text.length;
    if (!shown) return null;
    return seg.italic ? (
      <em key={i} className="italic">
        {shown}
      </em>
    ) : (
      <span key={i}>{shown}</span>
    );
  });
};

const TypedLines = ({ lines, className = "" }) => {
  const ref = useRef(null);
  const lengths = lines.map((line) => line.reduce((n, seg) => n + seg.text.length, 0));
  const total = lengths.reduce((a, b) => a + b, 0);
  const [typed, setTyped] = useState(-1); // -1: not started

  useEffect(() => {
    const el = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        setTyped(still ? total : 0);
        observer.disconnect();
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [total]);

  useEffect(() => {
    if (typed < 0 || typed >= total) return;
    const timer = setTimeout(() => setTyped((n) => n + 1), SPEED);
    return () => clearTimeout(timer);
  }, [typed, total]);

  // Which line holds the caret: the one being typed, or the last when done
  const starts = lengths.map((_, i) =>
    lengths.slice(0, i).reduce((a, b) => a + b, 0)
  );
  const active =
    typed < 0 ? -1 : starts.findLastIndex((s, i) => typed >= s && (typed < s + lengths[i] || i === lines.length - 1));

  return (
    <div ref={ref} className={className}>
      <p className="sr-only">
        {lines.map((line) => line.map((seg) => seg.text).join("")).join(", ")}
      </p>
      <p aria-hidden="true">
        {lines.map((line, i) => (
          <span key={i} className="block">
            <span className="relative inline-block whitespace-nowrap">
              <span className="invisible">
                <Segments segments={line} upTo={Infinity} />
              </span>
              <span className="absolute inset-0 text-left">
                <Segments segments={line} upTo={typed - starts[i]} />
                {i === active && (
                  <span className="ml-[0.04em] inline-block h-[0.82em] w-px translate-y-[0.08em] animate-caret bg-current" />
                )}
              </span>
            </span>
          </span>
        ))}
      </p>
    </div>
  );
};

export default TypedLines;
