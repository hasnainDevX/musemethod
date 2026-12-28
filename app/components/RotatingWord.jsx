"use client";

import { useEffect, useState } from "react";

// A word that types itself, holds, deletes, then types the next one, with a
// thin blinking caret (as on septembersocialmedia.com).
// Reduced motion: shows the first word only, no typing or blinking.
const TYPE_MS = 95;
const DELETE_MS = 45;
const HOLD_MS = 2200;

const RotatingWord = ({ words, className = "" }) => {
  const [wordIndex, setWordIndex] = useState(0);
  const [length, setLength] = useState(words[0].length);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const word = words[wordIndex];
    let delay = deleting ? DELETE_MS : TYPE_MS;
    if (!deleting && length === word.length) delay = HOLD_MS;

    const id = setTimeout(() => {
      if (!deleting && length === word.length) {
        setDeleting(true);
      } else if (deleting && length === 0) {
        setDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
      } else {
        setLength((l) => l + (deleting ? -1 : 1));
      }
    }, delay);
    return () => clearTimeout(id);
  }, [words, wordIndex, length, deleting]);

  return (
    <span className={className}>
      {/* Screen readers get one stable word, not the typing */}
      <span className="sr-only">{words[0]}</span>
      <span aria-hidden="true" className="inline-grid items-baseline text-left">
        {/* Every word, unseen and stacked, so the space always fits the
            longest one and nothing around it moves while it types */}
        {words.map((word) => (
          <span key={word} className="invisible col-start-1 row-start-1 whitespace-nowrap pr-[0.12em]">
            {word}
          </span>
        ))}
        <span className="col-start-1 row-start-1 whitespace-nowrap">
          {words[wordIndex].slice(0, length)}
          <span className="ml-1 inline-block h-[0.9em] w-px translate-y-[0.12em] animate-caret bg-current align-baseline" />
        </span>
      </span>
    </span>
  );
};

export default RotatingWord;
