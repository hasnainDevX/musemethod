"use client";

import { useState } from "react";
import Image from "next/image";
import Button from "../Button";
import TextMarquee from "../TextMarquee";
import { emailReady, sendEmail } from "../../lib/sendEmail";
import paper from "../../assets/textures/paper-fibre.jpeg";
import portrait from "../../assets/team/amija-portrait.jpg";

// The inquiry page, laid out like LNC Studio's contact page (measured at
// 1366px): one calm section with a tall picture flush with the left edge
// (49% wide; here Amija's workspace film), and on the right a single column
// of quiet underline fields: a "Name" group with first and last side by
// side, then email, the brand beside Instagram, the service as a dropdown,
// how they found me, a message box and the button. Under the form a small
// portrait sits beside the contact details, its foot level with the
// picture's. The heading is LNC's "Get to know me" line: "Let's work
// together" in large capitals drifting behind the picture (TextMarquee).
// Dressed in the brand: paper texture, Bodoni, the type-* sizes and the
// shared oxblood Button.
//
// Sending goes through EmailJS (lib/sendEmail.js, keys in .env.local). Until
// the keys are set, it opens the visitor's email app instead, with everything
// written out and addressed to Muse Method.

const EMAIL = "musemethod.manager@gmail.com";
const PHONE = "+1 480 252 5744";
const INSTAGRAM = "https://www.instagram.com/musemethod.agency/";

const SERVICES = [
  "Social Media Management",
  "Done-For-You Content",
  "Content Shoots + UGC",
  "Content + Brand Strategy",
  "Audits + Consulting Calls",
  "Not sure yet",
];

const label = "block type-label text-dark";
const subLabel = "block font-body text-[14px] font-light text-dark";
const field =
  "mt-2 block w-full rounded-none border-0 border-b border-dark/70 bg-transparent px-0 py-2.5 font-body text-base font-light text-dark outline-none transition-colors duration-300 placeholder:text-dark/60 focus:border-deep motion-reduce:transition-none";
const link =
  "block w-fit transition-colors duration-300 hover:text-deep motion-reduce:transition-none";

// The visible "(required)" note; the field's own required attribute is what
// screen readers announce
const Required = () => (
  <span aria-hidden="true" className="ml-1.5 font-body text-[12px] font-light normal-case tracking-normal text-dark/70">
    (required)
  </span>
);

// A select with the brand's thin chevron in place of the browser's arrow
const Select = ({ id, name, required, placeholder, children }) => (
  <div className="relative">
    <select
      id={id}
      name={name}
      required={required}
      defaultValue=""
      className={`${field} cursor-pointer appearance-none pr-8 invalid:text-dark/60`}
    >
      <option value="" disabled>
        {placeholder}
      </option>
      {children}
    </select>
    <svg
      aria-hidden="true"
      viewBox="0 0 12 8"
      className="pointer-events-none absolute bottom-4 right-1 w-3 fill-none stroke-dark"
    >
      <path d="M1 1.5l5 5 5-5" strokeWidth="1" />
    </svg>
  </div>
);

const NOTES = {
  idle: "Your discovery call is free.",
  sending: "Sending your enquiry…",
  sent: "Thank you. Your enquiry is with me, and I’ll reply by email to book your discovery call.",
  mailto: "Your email app should now be open with your details written out. Send it, and I’ll reply to confirm a time.",
  error: `That didn’t send. Please try again, or email me at ${EMAIL}.`,
};

const BookingForm = () => {
  // idle, sending, sent (through EmailJS), mailto (email app) or error
  const [status, setStatus] = useState("idle");

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const data = new FormData(form);
    const get = (key) => String(data.get(key) || "").trim();
    // Optional answers left blank are dropped (null), not sent as empty lines
    const optional = (key, title) => (get(key) ? `${title}: ${get(key)}` : null);
    const lines = [
      `Name: ${get("firstName")} ${get("lastName")}`,
      `Email: ${get("email")}`,
      optional("instagram", "Instagram"),
      `Brand: ${get("brand")}`,
      `Interested in: ${get("service")}`,
      `Heard about Muse Method from: ${get("heard")}`,
      "",
      "About the brand:",
      get("message") || "-",
    ].filter((line) => line !== null);
    const subject = `Discovery call: ${get("brand")}`;
    const message = lines.join("\n");

    if (!emailReady) {
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
      setStatus("mailto");
      return;
    }
    setStatus("sending");
    try {
      await sendEmail({
        subject,
        form: "Discovery call",
        from_name: `${get("firstName")} ${get("lastName")}`,
        reply_to: get("email"),
        message,
      });
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="booking-form"
      aria-labelledby="booking-form-heading"
      className="relative isolate scroll-mt-20 overflow-hidden text-dark"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <Image src={paper} alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-white/80" />
      </div>

      <h1 id="booking-form-heading" className="sr-only">
        Let&rsquo;s work together
      </h1>
      <TextMarquee
        text="Let’s work together"
        seconds={110}
        className="absolute inset-x-0 top-[128px] font-display text-[46px] uppercase leading-none md:top-[150px] md:text-[64px] lg:top-[170px] lg:text-[5.4vw]"
      />

      <div className="grid lg:grid-cols-[49%_1fr]">
        {/* The picture, flush with the left edge, above the moving words */}
        <div
          aria-hidden="true"
          className="relative z-10 mr-[28%] mt-14 aspect-[4/5] overflow-hidden bg-dark sm:mr-[42%] lg:mr-0 lg:mt-[104px] lg:aspect-auto lg:min-h-[760px]"
        >
          <video
            src="/videos/process-amija-workspace-walk.mp4"
            poster="/videos/process-amija-workspace-walk.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 size-full object-cover"
          />
        </div>

        <div className="relative z-10 px-6 pb-20 pt-14 sm:px-10 lg:px-0 lg:pb-0 lg:pl-[8.8vw] lg:pr-[86px] lg:pt-[296px]">
          <p className="max-w-[440px] type-body">
            Tell me a little about your brand, and I&rsquo;ll reply by email to
            book your free discovery call.
          </p>

          <form noValidate onSubmit={onSubmit} className="mt-12 max-w-[480px] space-y-8">
            <fieldset>
              <legend className={label}>Name</legend>
              <div className="mt-4 grid gap-x-6 gap-y-7 sm:grid-cols-2">
                <div>
                  <label htmlFor="firstName" className={subLabel}>
                    First name
                    <Required />
                  </label>
                  <input id="firstName" name="firstName" type="text" autoComplete="given-name" required className={field} />
                </div>
                <div>
                  <label htmlFor="lastName" className={subLabel}>
                    Last name
                    <Required />
                  </label>
                  <input id="lastName" name="lastName" type="text" autoComplete="family-name" required className={field} />
                </div>
              </div>
            </fieldset>

            <div>
              <label htmlFor="email" className={label}>
                Email
                <Required />
              </label>
              <input id="email" name="email" type="email" autoComplete="email" required className={field} />
            </div>

            <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
              <div>
                <label htmlFor="brand" className={label}>
                  Brand name
                  <Required />
                </label>
                <input id="brand" name="brand" type="text" autoComplete="organization" required className={field} />
              </div>
              <div>
                <label htmlFor="instagram" className={label}>
                  Instagram
                </label>
                <input id="instagram" name="instagram" type="text" placeholder="@yourbrand" className={field} />
              </div>
            </div>

            <div>
              <label htmlFor="service" className={label}>
                Service
                <Required />
              </label>
              <Select id="service" name="service" required placeholder="Select the service you're interested in">
                {SERVICES.map((service) => (
                  <option key={service}>{service}</option>
                ))}
              </Select>
            </div>

            <div>
              <label htmlFor="heard" className={label}>
                How did you hear about me?
                <Required />
              </label>
              <Select id="heard" name="heard" required placeholder="Select an option">
                <option>Instagram</option>
                <option>A friend or client</option>
                <option>Google</option>
                <option>Other</option>
              </Select>
            </div>

            <div>
              <label htmlFor="message" className={label}>
                Tell me about your brand
              </label>
              <textarea
                id="message"
                name="message"
                rows={3}
                placeholder="What you sell, who it's for, and where you'd like your feed to go"
                className={`${field} resize-y`}
              />
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                tone="fill"
                disabled={status === "sending"}
                className="h-[54px] min-w-[240px] disabled:cursor-wait disabled:opacity-70"
              >
                {status === "sending" ? "Sending…" : "Send me your brand’s story"}
              </Button>
              <p
                aria-live="polite"
                className={`mt-5 max-w-[440px] font-body text-[13px] font-light leading-relaxed ${status === "error" ? "text-deep" : "text-dark/80"}`}
              >
                {NOTES[status]}
              </p>
            </div>
          </form>

          {/* A small portrait beside the contact details, level with the
              picture's foot on desktop */}
          <div className="mt-16 flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10 lg:mt-20">
            <div className="relative aspect-[3/4] w-[140px] shrink-0 overflow-hidden bg-light lg:w-[150px]">
              <Image
                src={portrait}
                alt="Amija Wento, founder of Muse Method"
                fill
                sizes="150px"
                className="object-cover object-[50%_10%]"
              />
            </div>
            <div className="type-body">
              <a href={`mailto:${EMAIL}`} className={link}>
                {EMAIL}
              </a>
              <a href={`tel:${PHONE.replace(/\s/g, "")}`} className={link}>
                {PHONE}
              </a>
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className={link}>
                @musemethod.agency
              </a>
              <p className="mt-5 font-display text-[26px] leading-none">
                Muse <em className="italic text-deep">Method</em>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;
