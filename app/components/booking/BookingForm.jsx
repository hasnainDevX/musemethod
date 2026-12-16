"use client";

import { useState } from "react";
import Button from "../Button";

// The booking form, laid out like Lashed by Tash's (measured at 1366px): a
// full-bleed video behind one centred cream card (672px wide, 64px padding),
// a small italic line over a caps heading, a short rule, two centred lines of
// text, then the fields: names, email and phone in two columns with a line
// under each, the services as checkboxes, preferred date and time, how they
// heard about us, a message box, one full-width button and a small note.
// Dressed in the brand: the gold hairline inset frame, the type-* sizes,
// square oxblood checkboxes and the shared Button.
//
// No form service is connected yet, so sending opens the visitor's email app
// with everything written out, addressed to Muse Method. Swap in a form
// service here when one is chosen.

const EMAIL = "musemethod.manager@gmail.com";

const SERVICES = [
  "Social Media Management",
  "Done-For-You Content",
  "Content Shoots + UGC",
  "Content + Brand Strategy",
  "Audits + Consulting Calls",
  "Not sure yet",
];

const label = "block type-label text-dark";
const field =
  "mt-3 block w-full rounded-none border-0 border-b border-dark/40 bg-transparent px-0 py-2 font-body text-base font-light text-dark outline-none transition-colors duration-300 placeholder:text-dark-muted/70 focus:border-deep motion-reduce:transition-none";

const Required = () => (
  <span aria-hidden="true" className="text-deep">
    {" "}
    *
  </span>
);

// A select with the brand's thin chevron in place of the browser's arrow
const Select = ({ id, name, required, children }) => (
  <div className="relative">
    <select
      id={id}
      name={name}
      required={required}
      defaultValue=""
      className={`${field} cursor-pointer appearance-none pr-8`}
    >
      {children}
    </select>
    <svg
      aria-hidden="true"
      viewBox="0 0 12 8"
      className="pointer-events-none absolute right-1 bottom-4 w-3 fill-none stroke-dark"
    >
      <path d="M1 1.5l5 5 5-5" strokeWidth="1" />
    </svg>
  </div>
);

const BookingForm = () => {
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const data = new FormData(form);
    const get = (key) => String(data.get(key) || "").trim();
    const services = data.getAll("services");
    // Optional answers left blank are dropped (null), not sent as empty lines
    const optional = (key, title) => (get(key) ? `${title}: ${get(key)}` : null);
    const lines = [
      `Name: ${get("firstName")} ${get("lastName")}`,
      `Email: ${get("email")}`,
      optional("phone", "Phone"),
      `Brand: ${get("brand")}`,
      optional("instagram", "Instagram"),
      `Interested in: ${services.length ? services.join(", ") : "Not sure yet"}`,
      optional("date", "Preferred date"),
      optional("time", "Preferred time"),
      `Heard about Muse Method from: ${get("heard")}`,
      "",
      "About the brand:",
      get("message") || "-",
    ].filter((line) => line !== null);
    const subject = `Discovery call: ${get("brand")}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    setSent(true);
  };

  return (
    <section
      id="booking-form"
      aria-labelledby="booking-form-heading"
      className="relative isolate scroll-mt-20 overflow-hidden bg-dark px-4 section-y text-dark sm:px-6"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <video
          src="/videos/process-amija-workspace-walk.mp4"
          poster="/videos/amija-workspace-walk-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-black/35" />
      </div>

      <div className="relative mx-auto max-w-[704px] bg-light px-7 py-16 md:px-20 md:py-20">
        {/* The brand's one frame: a gold hairline set in from the edge */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[10px] border border-gold/60"
        />

        <div className="relative text-center">
          <p className="type-tagline text-dark-muted">
            Let&rsquo;s give your brand a feed worth
          </p>
          <h2
            id="booking-form-heading"
            className="mt-2 type-h2 uppercase tracking-[0.04em]"
          >
            Following
          </h2>
          <span aria-hidden="true" className="mx-auto mt-7 block h-px w-14 bg-gold" />
          <div className="mx-auto mt-7 max-w-[448px] space-y-4 type-body">
            <p>
              Every partnership starts with a free discovery call, so we can
              learn your brand, your goals and what your feed needs to do for
              you.
            </p>
            <p>
              Fill out the form below and we&rsquo;ll reply by email to confirm
              a time.
            </p>
          </div>
        </div>

        <form
          noValidate
          onSubmit={onSubmit}
          className="relative mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2"
        >
          <div>
            <label htmlFor="firstName" className={label}>
              First name<Required />
            </label>
            <input id="firstName" name="firstName" type="text" autoComplete="given-name" required className={field} />
          </div>
          <div>
            <label htmlFor="lastName" className={label}>
              Last name<Required />
            </label>
            <input id="lastName" name="lastName" type="text" autoComplete="family-name" required className={field} />
          </div>
          <div>
            <label htmlFor="email" className={label}>
              Email<Required />
            </label>
            <input id="email" name="email" type="email" autoComplete="email" required className={field} />
          </div>
          <div>
            <label htmlFor="phone" className={label}>
              Phone
            </label>
            <input id="phone" name="phone" type="tel" autoComplete="tel" className={field} />
          </div>
          <div>
            <label htmlFor="brand" className={label}>
              Brand name<Required />
            </label>
            <input id="brand" name="brand" type="text" autoComplete="organization" required className={field} />
          </div>
          <div>
            <label htmlFor="instagram" className={label}>
              Instagram
            </label>
            <input id="instagram" name="instagram" type="text" placeholder="@yourbrand" className={field} />
          </div>

          <fieldset className="sm:col-span-2">
            <legend className={label}>What can we help with?</legend>
            <div className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {SERVICES.map((service) => (
                <label
                  key={service}
                  className="flex cursor-pointer items-center gap-3 font-body text-[15px] font-light"
                >
                  <input
                    type="checkbox"
                    name="services"
                    value={service}
                    className="size-[15px] shrink-0 cursor-pointer appearance-none border border-dark/60 transition-colors duration-200 checked:border-deep checked:bg-deep checked:shadow-[inset_0_0_0_3px_#F2EDE0] focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-deep motion-reduce:transition-none"
                  />
                  {service}
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor="date" className={label}>
              Preferred date
            </label>
            <input id="date" name="date" type="date" className={field} />
          </div>
          <div>
            <label htmlFor="time" className={label}>
              Preferred time
            </label>
            <Select id="time" name="time">
              <option value="">Select an option</option>
              <option>Morning</option>
              <option>Afternoon</option>
              <option>Evening</option>
            </Select>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="heard" className={label}>
              How did you hear about us?<Required />
            </label>
            <Select id="heard" name="heard" required>
              <option value="" disabled>
                Select an option
              </option>
              <option>Instagram</option>
              <option>A friend or client</option>
              <option>Google</option>
              <option>Other</option>
            </Select>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="message" className={label}>
              Tell us about your brand
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="What you sell, who it's for, and where you'd like your feed to go"
              className={`${field} resize-y border border-dark/40 px-3 py-3`}
            />
          </div>

          <div className="sm:col-span-2">
            <Button type="submit" tone="fill" className="h-[54px] w-full">
              Send us your brand&apos;s story
            </Button>
            <p aria-live="polite" className="mx-auto mt-5 max-w-[440px] text-center font-body text-[13px] font-light leading-relaxed text-dark-muted">
              {sent ? (
                <>
                  Your email app should now be open with your details written
                  out. Send it, and we&rsquo;ll reply to confirm a time.
                </>
              ) : (
                <>
                  Your discovery call is free. Prefer to write yourself? Email{" "}
                  <a
                    href={`mailto:${EMAIL}`}
                    className="underline decoration-gold underline-offset-4 transition-colors duration-300 hover:text-deep motion-reduce:transition-none"
                  >
                    {EMAIL}
                  </a>
                  .
                </>
              )}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
};

export default BookingForm;
