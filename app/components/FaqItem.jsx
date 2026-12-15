"use client";

import { useId, useState } from "react";

// One FAQ row. The answer slides open and closed (its row height animates
// from 0 to its natural height) and fades in, instead of snapping like a
// plain <details>; the plus turns into an x. Reduced motion: no animation.

const Plus = ({ open }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 33 33"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    className={`size-[33px] shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.2,0.6,0.2,1)] motion-reduce:transition-none ${open ? "rotate-45" : ""}`}
  >
    <path d="M16.5 3v27M3 16.5h27" />
  </svg>
);

const FaqItem = ({ question, answer }) => {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className="border-b border-dark/70">
      <h3>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={() => setOpen((o) => !o)}
          className="flex w-full cursor-pointer items-center justify-between gap-8 pt-9 pb-5 text-left transition-colors duration-300 hover:text-deep motion-reduce:transition-none"
        >
          <span className="font-hairline text-[24px] font-light leading-[1.05] md:text-[30px]">
            {question}
          </span>
          <Plus open={open} />
        </button>
      </h3>
      <div
        id={`${id}-a`}
        role="region"
        aria-labelledby={`${id}-q`}
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.2,0.6,0.2,1)] motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden">
          <p
            className={`max-w-[46rem] pb-8 font-body text-[16px] font-normal leading-[1.75] text-dark transition-opacity duration-500 motion-reduce:transition-none ${open ? "opacity-100" : "opacity-0"}`}
          >
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
};

export default FaqItem;
