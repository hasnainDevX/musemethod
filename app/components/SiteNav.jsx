"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import logo from "../assets/brand/logo.png";

// Site navigation: logo and caps links on desktop. On phones a two-line
// button opens a menu laid out like Soul Coast Creative's (measured at
// 440x956): a very dark oxblood panel 85.5% of the screen tall, a thin 55px
// close X, six centred serif links 80px apart that alternate roman and
// italic, 246px cream hairlines between them, and the name in italic running
// just past both edges at the bottom.
//
// `links` is the desktop row; `menu` is the phone menu (it adds FAQ).

const SiteNav = ({ links, menu, className = "" }) => {
  const [open, setOpen] = useState(false);
  const openButton = useRef(null);
  const closeButton = useRef(null);

  // While open: no page scroll behind it, Esc closes, focus moves into it
  // and goes back to the menu button when it closes.
  useEffect(() => {
    if (!open) return;
    const button = openButton.current;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      button?.focus();
    };
  }, [open]);

  return (
    <nav
      aria-label="Main"
      className={`flex w-full items-center justify-between px-8 py-6 md:px-14 ${className}`}
    >
      <Link href="/" aria-label="Muse Method home">
        <Image
          src={logo}
          alt="Muse Method"
          width={100}
          height={100}
          priority
          className="h-20 w-20 object-contain"
        />
      </Link>

      <div className="hidden items-center gap-12 font-body text-xs tracking-wider text-light md:flex">
        {links.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            aria-current={link.current ? "page" : undefined}
          >
            {link.label}
          </Link>
        ))}
      </div>

      {/* Phone menu button: two thin lines */}
      <button
        ref={openButton}
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen(true)}
        className="flex h-11 w-14 flex-col items-stretch justify-center gap-[11px] md:hidden"
      >
        <span className="h-[1.5px] bg-light" />
        <span className="h-[1.5px] bg-light" />
      </button>

      {open &&
        createPortal(
          <div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-x-0 top-0 z-50 flex h-[85.5svh] min-h-[620px] flex-col items-center overflow-hidden bg-[color-mix(in_srgb,var(--color-deep)_56%,black)] text-light motion-safe:animate-[menu-in_450ms_cubic-bezier(0.2,0.6,0.2,1)] md:hidden"
          >
            <button
              ref={closeButton}
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="absolute top-[max(8.4svh,40px)] right-10 size-[55px]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 55 55"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="size-full"
              >
                <path d="M14 14l27 27M41 14L14 41" />
              </svg>
            </button>

            <ul className="mt-[max(21.4svh,120px)] w-[246px]">
              {menu.map((link, i) => (
                <li key={link.label} className="border-t border-light first:border-t-0">
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`flex h-[min(8.4svh,80px)] min-h-[60px] items-center justify-center font-display text-[34px] font-normal leading-none tracking-[-0.02em] ${i % 2 ? "italic" : ""}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <p
              aria-hidden="true"
              className="mt-auto mb-[3.9svh] whitespace-nowrap font-display text-[19.5vw] font-normal italic leading-none tracking-[-0.03em]"
            >
              Muse Method
            </p>
          </div>,
          document.body
        )}
    </nav>
  );
};

export default SiteNav;
