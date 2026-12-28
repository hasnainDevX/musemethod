"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Button from "../Button";
import TextMarquee from "../TextMarquee";
import { emailReady, sendEmail } from "../../lib/sendEmail";
import paper from "../../assets/textures/paper-fibre.jpeg";
import deskCoffee from "../../assets/team/amija-desk-coffee.jpg";

// The inquiry page, laid out like LNC Studio's contact page (measured at
// 1366px): one calm section with a tall picture set in from the left edge
// (here Amija's workspace film), and on the right a single column
// of quiet underline fields: a "Name" group with first and last side by
// side, then email, the brand beside Instagram, the service as a dropdown,
// how they found me, a message box and the button. The heading is LNC's "Get to know me" line: "Let's work
// together" in large capitals drifting behind the picture (TextMarquee).
// Dressed in the brand: paper texture, Bodoni, the type-* sizes and the
// shared oxblood Button.
//
// Sending goes through EmailJS (lib/sendEmail.js, keys in .env.local). Until
// the keys are set, it opens the visitor's email app instead, with everything
// written out and addressed to Muse Method.

const EMAIL = "musemethod.manager@gmail.com";

// A service's own button links here as /booking?service=<id> (the ids in
// ServiceDetails.jsx), and the form opens with that service chosen
const SERVICE_IDS = {
  management: "Social Media Management",
  content: "Done-For-You Content",
  shoots: "Content Shoots + UGC",
  strategy: "Content + Brand Strategy",
  audits: "Audits + Consulting Calls",
};

const SERVICES = [
  "Social Media Management",
  "Done-For-You Content",
  "Content Shoots + UGC",
  "Content + Brand Strategy",
  "Audits + Consulting Calls",
  "Not sure yet",
];

const label = "block type-label text-black";
const subLabel = "block font-body text-[14px] font-normal text-black";
const field =
  "mt-2 block w-full rounded-none border-0 border-b border-dark/70 bg-transparent px-0 py-2.5 font-body text-base font-normal text-black outline-none transition-colors duration-300 placeholder:text-black/60 focus:border-deep motion-reduce:transition-none";
// The visible "(required)" note; the field's own required attribute is what
// screen readers announce
const Required = () => (
  <span aria-hidden="true" className="ml-1.5 font-body text-[12px] font-normal normal-case tracking-normal text-black">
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
      className={`${field} cursor-pointer appearance-none pr-8 invalid:text-black`}
    >
      <option value="" disabled>
        {placeholder}
      </option>
      {children}
    </select>
    <svg
      aria-hidden="true"
      viewBox="0 0 12 8"
      className="pointer-events-none absolute bottom-4 right-1 w-3 fill-none stroke-black"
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
  const formRef = useRef(null);

  useEffect(() => {
    const chosen = SERVICE_IDS[new URLSearchParams(window.location.search).get("service")];
    if (chosen) formRef.current.elements.service.value = chosen;
  }, []);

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
    const name = [get("firstName"), get("lastName")].filter(Boolean).join(" ");
    const lines = [
      `Name: ${name}`,
      `Email: ${get("email")}`,
      optional("instagram", "Instagram"),
      `Brand: ${get("brand")}`,
      `Interested in: ${get("service")}`,
      optional("heard", "Heard about Muse Method from"),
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
        from_name: name,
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
      className="relative isolate scroll-mt-20 overflow-hidden text-black"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <Image src={paper} quality={50} alt="" fill sizes="100vw" className="object-cover" />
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
        {/* The picture, set in from the left edge so the moving words show
            on both sides of it */}
        <div
          aria-hidden="true"
          className="relative z-10 ml-[10%] mr-[22%] mt-14 aspect-[4/5] overflow-hidden bg-dark sm:ml-[12%] sm:mr-[36%] lg:ml-[11.6vw] lg:mr-0 lg:mt-[104px] lg:aspect-auto lg:min-h-[760px]"
        >
          {/* A still of Amija at her sunlit desk with a coffee, from her
              office clip (source-media/videos/IMG_1178.MOV at 45s), in place
              of the walking video. */}
          <Image
            src={deskCoffee}
            alt=""
            fill
            preload
            sizes="(min-width: 1024px) 38vw, 70vw"
            placeholder="blur"
            className="object-cover object-[100%_50%]"
          />
        </div>

        <div className="relative z-10 px-6 pb-20 pt-14 sm:px-10 lg:px-0 lg:pb-[104px] lg:pl-[8.8vw] lg:pr-[86px] lg:pt-[296px]">
          <p className="max-w-[440px] type-body">
            Tell me a little about your brand, and I&rsquo;ll reply by email to
            book your free discovery call.
          </p>

          {/* toolname and tooldescription describe the form to AI agents in
              the browser (WebMCP). An agent can fill it in; there is no
              toolautosubmit, so the visitor always presses send. */}
          <form
            ref={formRef}
            noValidate
            onSubmit={onSubmit}
            toolname="request_discovery_call"
            tooldescription="Ask Amija Wento of Muse Method for a free discovery call about social media management, content or strategy. She replies by email."
            className="mt-12 max-w-[480px] space-y-8"
          >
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
                  </label>
                  <input id="lastName" name="lastName" type="text" autoComplete="family-name" className={field} />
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
                <input id="instagram" name="instagram" type="text" placeholder="@yourbrand" toolparamdescription="The brand's Instagram handle, optional" className={field} />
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
              </label>
              <Select id="heard" name="heard" placeholder="Select an option">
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
                toolparamdescription="What the brand sells, who it is for and where they would like the feed to go, optional"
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
                {status === "sending" ? "Sending…" : "Request my free call"}
              </Button>
              <p
                aria-live="polite"
                className={`mt-5 max-w-[440px] font-body text-[13px] font-normal leading-relaxed ${status === "error" ? "font-medium text-black" : "text-black"}`}
              >
                {NOTES[status]}
              </p>
            </div>
          </form>

        </div>
      </div>
    </section>
  );
};

export default BookingForm;
