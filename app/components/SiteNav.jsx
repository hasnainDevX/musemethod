"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logo from "../assets/brand/logo.png";
import logoMark from "../assets/brand/logo-mark.png";

// Site navigation: logo and caps links on desktop. On phones a two-line
// button opens a full-screen menu laid out like Soul Coast Creative's
// (measured at 440x956): a very dark oxblood panel, a thin 55px close X, six
// centred serif links 80px apart that alternate roman and italic, 246px
// cream hairlines between them, and the name in italic running just past
// both edges at the bottom.
//
// Two looks, same links on every page:
// - "overlay" (default): cream links over a hero photo or video. Once it
//   scrolls out of view, the white bar below slides down from the top and
//   stays pinned, so every page keeps the nav in reach, as Work does.
// - "bar": for pages with no hero photo, a solid white bar that stays at the
//   top as you scroll, like The Frosted Touch's (measured at 1366px): 57px
//   tall, a thin rule under it, a 1200px row, and the last link as a
//   filled 30px button. Put it outside <main> so it stays pinned through the
//   footer.

// The same links on every page. Section links carry the full path
// ("/#about") so they also work from the services page.
const LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Free plan", href: "/plan" },
  { label: "Inquire", href: "/booking" },
];

// Desktop links: a hairline draws in under a link on hover or keyboard
// focus, and stays under the page you are on.
const UNDERLINE =
  "relative py-1 after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:ease-brand hover:after:scale-x-100 focus-visible:after:scale-x-100 aria-[current=page]:after:scale-x-100 motion-reduce:after:transition-none";

// Next's Link does nothing when the address already ends in the same #hash
// (click About, scroll back up, click About again). For a link to the page
// you are on, scroll there directly instead.
const scrollOnPage = (e, href) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  const [path, hash] = href.split("#");
  if (path !== window.location.pathname) return;
  e.preventDefault();
  const target = hash && document.getElementById(hash);
  if (target) target.scrollIntoView();
  else window.scrollTo({ top: 0 });
  window.history.pushState(null, "", hash ? `#${hash}` : path);
};

// floating/shown: only for the pinned copy of the bar that an overlay nav
// brings in (fixed to the top, slid up out of sight until `shown`).
const SiteNav = ({ variant = "overlay", className = "", floating = false, shown = true }) => {
  const bar = variant === "bar";
  const pathname = usePathname();
  const navRef = useRef(null);
  // Overlay navs: null before the first check, then true once the nav has
  // scrolled out of view and the pinned bar should show
  const [pinned, setPinned] = useState(null);
  const [open, setOpen] = useState(false);
  // True while the menu plays its closing animation, before it unmounts
  const [closing, setClosing] = useState(false);
  const openButton = useRef(null);
  const closeButton = useRef(null);
  const closeTimer = useRef(null);

  // Close the menu: it lifts away over 350ms (at once with reduced motion),
  // then unmounts. `refocus` puts focus back on the menu button.
  const closeMenu = useCallback((refocus) => {
    const finish = () => {
      setOpen(false);
      setClosing(false);
      if (refocus) openButton.current?.focus({ preventScroll: true });
    };
    clearTimeout(closeTimer.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    setClosing(true);
    closeTimer.current = setTimeout(finish, 350);
  }, []);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  useEffect(() => {
    if (bar) return;
    const observer = new IntersectionObserver(([entry]) => setPinned(!entry.isIntersecting));
    observer.observe(navRef.current);
    return () => observer.disconnect();
  }, [bar]);

  // While open: no page scroll behind it, focus moves into it, and Esc
  // closes it and puts focus back on the menu button.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") closeMenu(true);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, closeMenu]);

  return (
    <>
    <nav
      ref={navRef}
      aria-label="Main"
      // Only one nav is ever reachable: the overlay while it is on screen,
      // the pinned bar once it has slid in
      inert={floating ? !shown : pinned === true}
      className={
        bar
          ? `${
              floating
                ? `fixed inset-x-0 top-0 transition-transform duration-500 ease-brand motion-reduce:transition-none ${shown ? "translate-y-0" : "-translate-y-full"}`
                : "sticky top-0"
            } z-40 w-full border-b border-black bg-white text-black ${className}`
          : `w-full ${className}`
      }
    >
      <div
        className={
          bar
            ? "mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 md:h-[57px] md:pr-[38px] md:pl-[45px]"
            : "flex items-center justify-between px-8 py-6 md:px-14"
        }
      >
        <Link
          href="/"
          aria-label="Muse Method home"
          onClick={(e) => scrollOnPage(e, "/")}
        >
          {bar ? (
            // Cropped copy of the logo, so the mark fills the slim bar
            <Image
              src={logoMark}
              alt="Muse Method"
              preload
              className="h-10 w-auto md:h-[38px]"
            />
          ) : (
            <Image
              src={logo}
              alt="Muse Method"
              width={100}
              height={100}
              preload
              className="h-20 w-20 object-contain"
            />
          )}
        </Link>

        <div
          className={`hidden items-center gap-7 whitespace-nowrap lg:gap-12 font-body text-[13px] font-medium uppercase tracking-[0.12em] md:flex ${bar ? "text-black" : "text-white"}`}
        >
          {LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              aria-current={link.href === pathname ? "page" : undefined}
              onClick={(e) => scrollOnPage(e, link.href)}
              className={
                bar && link.label === "Inquire"
                  ? "inline-flex h-[30px] items-center bg-deep px-6 text-white transition-colors duration-300 hover:bg-dark hover:animate-[nav-pulse_1.4s_var(--ease-brand)_infinite] focus-visible:animate-[nav-pulse_1.4s_var(--ease-brand)_infinite] motion-reduce:transition-none motion-reduce:hover:animate-none motion-reduce:focus-visible:animate-none"
                  : UNDERLINE
              }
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
          <span className={`h-[1.5px] ${bar ? "bg-black" : "bg-light"}`} />
          <span className={`h-[1.5px] ${bar ? "bg-black" : "bg-light"}`} />
        </button>
      </div>

      {open &&
        createPortal(
          <div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className={`fixed inset-0 z-50 flex flex-col items-center overflow-x-hidden overflow-y-auto bg-[color-mix(in_srgb,var(--color-deep)_56%,black)] text-white md:hidden ${
              closing
                ? "motion-safe:animate-[menu-out_350ms_cubic-bezier(0.4,0,0.6,1)_forwards]"
                : "motion-safe:animate-[menu-in_450ms_var(--ease-brand)]"
            }`}
          >
            <button
              ref={closeButton}
              type="button"
              aria-label="Close menu"
              onClick={() => closeMenu(true)}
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

            <ul className="mt-[max(21.4svh,120px)] w-[246px] shrink-0">
              {LINKS.map((link, i) => (
                <li
                  key={link.label}
                  className="border-t border-light first:border-t-0 motion-safe:animate-[menu-item-in_600ms_var(--ease-brand)_both]"
                  style={{ animationDelay: `${150 + i * 60}ms` }}
                >
                  <Link
                    href={link.href}
                    aria-current={link.href === pathname ? "page" : undefined}
                    onClick={(e) => {
                      closeMenu(false);
                      scrollOnPage(e, link.href);
                    }}
                    className={`flex h-[min(8.4svh,80px)] min-h-[60px] items-center justify-center font-display text-[34px] font-semibold leading-none tracking-[-0.02em] ${i % 2 ? "italic" : ""}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <p
              aria-hidden="true"
              className="mt-auto shrink-0 whitespace-nowrap pt-10 pb-[5svh] font-display text-[19.5vw] font-normal italic leading-none tracking-[-0.03em] motion-safe:animate-[menu-item-in_800ms_var(--ease-brand)_500ms_both]"
            >
              Muse Method
            </p>
          </div>,
          document.body
        )}
    </nav>
    {/* The overlay's pinned bar, at the end of <body> so no section can
        cover it */}
    {!bar &&
      pinned !== null &&
      createPortal(<SiteNav variant="bar" floating shown={pinned} />, document.body)}
    </>
  );
};

export default SiteNav;
