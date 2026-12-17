"use client";

import { useState } from "react";

// The cream line above the nav, with a cross to close it. Closing lasts
// until the next page load: it stays shut while moving between pages and
// comes back on a reload or a new visit. The full-screen heroes size
// themselves around it through --announce, so closing it sets that to 0
// and they grow into the space it leaves.

let closedThisLoad = false;

const AnnouncementBar = () => {
  const [open, setOpen] = useState(() => !closedThisLoad);
  if (!open) return null;

  const close = () => {
    closedThisLoad = true;
    document.documentElement.style.setProperty("--announce", "0px");
    setOpen(false);
  };

  return (
    <div className="relative flex items-center justify-center bg-light px-9 py-2 text-dark md:px-12">
      <p className="font-body text-[11px] font-medium uppercase leading-none tracking-[0.12em]">
        Now accepting new clients for 2027
      </p>
      <button
        type="button"
        onClick={close}
        aria-label="Close announcement"
        className="absolute right-0.5 top-1/2 grid size-8 -translate-y-1/2 place-items-center text-dark/75 transition-colors duration-300 hover:text-deep focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-deep motion-reduce:transition-none md:right-4"
      >
        <svg aria-hidden="true" viewBox="0 0 10 10" fill="none" strokeWidth="1.2" className="size-2.5 stroke-current">
          <path d="M1 1l8 8M9 1L1 9" />
        </svg>
      </button>
    </div>
  );
};

export default AnnouncementBar;
