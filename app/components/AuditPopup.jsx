"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Button from "./Button";
import { emailReady, sendEmail } from "../lib/sendEmail";
import portrait from "../assets/team/amija-portrait.jpg";
import logoMark from "../assets/brand/logo-mark.png";

// The free feed audit pop-up, laid out like ICON Amsterdam's sign-up pop-up
// (from OptiMonk's library, "Editorial Luxury"): a centred box split into a
// photo on the left (47%) and, on the right, the logo, a two-line uppercase
// headline, one short line, one field, a full-width button, a small privacy
// line and an underlined "No thanks", with a plain X in the top corner. On
// phones it becomes a sheet that rises from the bottom, photo on top. It
// opens 5 seconds after arrival, as theirs does, once the visitor has
// scrolled, tapped or typed, never on the booking page,
// and stays away for 30 days once closed (for good once sent).
// Sending goes through EmailJS (lib/sendEmail.js), which also asks for an
// email address so the audit has somewhere to go. Until the keys are set,
// it opens the visitor's email app with the request written out instead,
// like the booking form.

const EMAIL = "musemethod.manager@gmail.com";
const KEY = "mm-audit-popup";
const DELAY = 5000;
const AWAY_DAYS = 30;

const suppressed = () => {
  try {
    const saved = window.localStorage.getItem(KEY);
    if (!saved) return false;
    if (saved === "sent") return true;
    return Date.now() < Number(saved);
  } catch {
    return false;
  }
};

const remember = (value) => {
  try {
    window.localStorage.setItem(KEY, value);
  } catch {
    // Private browsing: it may simply show again next visit
  }
};

// "@name", "name" or an instagram.com link all become "name"
const cleanHandle = (value) =>
  value
    .trim()
    .replace(/^https?:\/\/(www\.)?instagram\.com\//i, "")
    .replace(/^@/, "")
    .replace(/[/?#].*$/, "");

const AuditPopup = () => {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const dialog = useRef(null);
  const returnFocus = useRef(null);
  const handled = useRef(false);

  // Open once, a few seconds in and after the visitor has scrolled, tapped
  // or typed, unless closed recently or on /booking. Waiting for that first
  // move keeps the pop-up out of the page's loading time (Google counts
  // whatever large picture appears before it).
  useEffect(() => {
    if (handled.current || pathname === "/booking" || suppressed()) return;
    const moves = ["scroll", "pointerdown", "keydown"];
    let waited = false;
    let moved = false;
    const open = () => {
      if (!waited || !moved || handled.current) return;
      handled.current = true;
      returnFocus.current = document.activeElement;
      setMounted(true);
    };
    const onMove = () => {
      moved = true;
      open();
    };
    const timer = setTimeout(() => {
      waited = true;
      open();
    }, DELAY);
    moves.forEach((name) => window.addEventListener(name, onMove, { once: true, passive: true }));
    return () => {
      clearTimeout(timer);
      moves.forEach((name) => window.removeEventListener(name, onMove));
    };
  }, [pathname]);

  // Fade and rise in on the frame after mounting; lock the page behind
  useEffect(() => {
    if (!mounted) return;
    const frame = requestAnimationFrame(() => setVisible(true));
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = "hidden";
    dialog.current?.focus();
    return () => {
      cancelAnimationFrame(frame);
      root.style.overflow = before;
    };
  }, [mounted]);

  const close = () => {
    if (!sent) remember(String(Date.now() + AWAY_DAYS * 24 * 60 * 60 * 1000));
    setVisible(false);
    setTimeout(() => {
      setMounted(false);
      returnFocus.current?.focus?.();
    }, 450);
  };

  // Escape closes; Tab stays inside the box
  const onKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
      return;
    }
    if (e.key !== "Tab") return;
    const items = dialog.current.querySelectorAll("a[href], button, input");
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const handle = cleanHandle(data.get("handle") || "");
    const email = String(data.get("email") || "").trim();
    if (!handle) {
      setError("Please add your Instagram handle.");
      return;
    }
    if (emailReady && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please add your email, so I can send your audit.");
      return;
    }
    const subject = "Free feed audit request";

    if (emailReady) {
      setSending(true);
      try {
        await sendEmail({
          subject,
          form: "Feed audit",
          from_name: `@${handle}`,
          reply_to: email,
          message: `I would love a free feed audit.\n\nInstagram: @${handle}\nEmail: ${email}`,
        });
      } catch {
        setSending(false);
        setError(`That didn't send. Please try again, or email me at ${EMAIL}.`);
        return;
      }
      setSending(false);
    } else {
      const body = `Hi Amija,\n\nI would love a free feed audit.\n\nInstagram: @${handle}\n\nThank you`;
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
    remember("sent");
    setSent(true);
  };

  if (!mounted) return null;

  return (
    <div
      className={`fixed inset-0 z-[60] flex items-end justify-center bg-black/50 transition-opacity duration-500 md:items-center md:p-6 motion-reduce:transition-none ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="audit-heading"
        tabIndex={-1}
        onKeyDown={onKeyDown}
        className={`relative flex max-h-[92svh] w-full flex-col overflow-y-auto bg-white text-black outline-none transition-transform duration-500 ease-brand md:grid md:max-h-none md:max-w-[820px] md:grid-cols-[47fr_53fr] md:overflow-visible motion-reduce:transition-none ${
          visible ? "translate-y-0" : "translate-y-full md:translate-y-3"
        }`}
      >
        <div className="relative h-[180px] shrink-0 bg-dark md:h-auto md:min-h-[540px]">
          <Image
            src={portrait}
            alt="Amija, founder of Muse Method"
            fill
            sizes="(min-width: 768px) 385px, 100vw"
            className="object-cover object-[50%_9%] md:object-[50%_22%]"
          />
        </div>

        <div className="relative flex flex-col items-center px-7 pt-8 pb-7 text-center md:px-11 md:pt-14 md:pb-9">
          <button
            type="button"
            aria-label="Close"
            onClick={close}
            className="absolute right-3 top-3 grid size-10 cursor-pointer place-items-center text-black transition-colors duration-300 hover:text-deep md:right-[14px] md:top-[14px] motion-reduce:transition-none"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="w-5 fill-none stroke-current">
              <path d="M5 5l14 14M19 5L5 19" strokeWidth="1.4" />
            </svg>
          </button>

          <Image src={logoMark} alt="Muse Method" className="h-[38px] w-auto md:h-[46px]" />

          {sent ? (
            <>
              <h2 id="audit-heading" className="mt-6 font-display text-[32px] uppercase leading-[1.05] tracking-[0.02em] md:mt-8 md:text-[40px]">
                Thank you
              </h2>
              <p className="mt-5 max-w-[310px] type-body">
                {emailReady ? (
                  <>
                    Your request is with me. I&rsquo;ll look through your feed
                    and email you your audit.
                  </>
                ) : (
                  <>
                    Your email app should open with your request ready to
                    send. Once it reaches me, I&rsquo;ll look through your
                    feed and reply with your audit.
                  </>
                )}
              </p>
              <Button onClick={close} tone="fill" className="mt-8 h-[48px] w-full max-w-[330px]">
                Back to the site
              </Button>
            </>
          ) : (
            <>
              <h2 id="audit-heading" className="mt-6 font-display text-[32px] uppercase leading-[1.05] tracking-[0.02em] md:mt-8 md:text-[40px]">
                A free
                <br />
                feed audit
              </h2>
              <p className="mt-5 max-w-[330px] text-balance type-body">
                Share your Instagram and I&rsquo;ll look through your feed,
                then send you three changes to make it work harder.
              </p>

              <form
                noValidate
                onSubmit={onSubmit}
                toolname="request_feed_audit"
                tooldescription="Ask Muse Method for a free Instagram feed audit, sent by email."
                className="mt-6 w-full max-w-[330px] md:mt-7"
              >
                <label htmlFor="audit-handle" className="sr-only">
                  Your Instagram handle
                </label>
                <input
                  id="audit-handle"
                  name="handle"
                  type="text"
                  autoComplete="off"
                  placeholder="Your Instagram handle"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "audit-error" : undefined}
                  onChange={() => error && setError("")}
                  className="block h-[48px] w-full rounded-none border border-dark/25 bg-white px-4 font-body text-[14px] font-normal text-black outline-none transition-colors duration-300 placeholder:text-black/60 focus:border-deep motion-reduce:transition-none"
                />
                {emailReady && (
                  <>
                    <label htmlFor="audit-email" className="sr-only">
                      Your email
                    </label>
                    <input
                      id="audit-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="Your email"
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? "audit-error" : undefined}
                      onChange={() => error && setError("")}
                      className="mt-2 block h-[48px] w-full rounded-none border border-dark/25 bg-white px-4 font-body text-[14px] font-normal text-black outline-none transition-colors duration-300 placeholder:text-black/60 focus:border-deep motion-reduce:transition-none"
                    />
                  </>
                )}
                {error && (
                  <p id="audit-error" className="mt-2 text-left font-body text-[12px] text-black">
                    {error}
                  </p>
                )}
                <Button
                  type="submit"
                  tone="fill"
                  disabled={sending}
                  className="mt-2 h-[48px] w-full disabled:cursor-wait disabled:opacity-70"
                >
                  {sending ? "Sending…" : "Send me my audit"}
                </Button>
              </form>

              <p className="mt-4 font-body text-[11px] font-normal text-black">
                I will only use this to send your audit.
              </p>
              <button
                type="button"
                onClick={close}
                className="mt-4 cursor-pointer font-body text-[10px] font-medium uppercase tracking-[0.14em] underline underline-offset-4 transition-colors duration-300 hover:text-deep motion-reduce:transition-none"
              >
                No thanks
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuditPopup;
