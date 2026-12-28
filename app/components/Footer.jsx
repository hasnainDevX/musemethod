import Image from "next/image";
import Link from "next/link";
import amber from "../assets/work/amber-flatlay.jpg";
import brewBox from "../assets/work/brew-box-iced-coffee.jpg";
import creatorKit from "../assets/work/creator-kit-flatlay.jpg";
import necklace from "../assets/work/necklace-pouch.jpg";
import lotion from "../assets/work/body-lotion-flower.jpg";
import swimwear from "../assets/work/sunscreen-swimwear.jpg";
import leather from "../assets/work/leather-pouch-marble.jpg";
import clawClip from "../assets/work/pink-tube-claw-clip.jpg";
import shampoo from "../assets/work/palo-santo-shampoo.jpg";

// Footer, laid out like Soul Coast Creative's (measured at 1366px): a strip of
// 216px feed tiles, then on oxblood a two-column mono nav, centred icons and a
// small contact block, a giant faded wordmark and a thin cream credit bar.

const INSTAGRAM = "https://www.instagram.com/musemethod.agency/";
const EMAIL = "musemethod.manager@gmail.com";
const PHONE = "+1 480 252 5744";
// Fixed, not new Date(): Next 16 refuses changing values while prerendering.
const YEAR = 2026;

const tiles = [amber, brewBox, creatorKit, necklace, lotion, swimwear, leather, clawClip, shampoo];

const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "FAQ", href: "/#faq" },
  { label: "Free plan", href: "/plan" },
  { label: "Inquire", href: "/booking" },
];

const iconClass = "size-[34px]";

const icons = [
  {
    label: "Instagram",
    href: INSTAGRAM,
    svg: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={iconClass}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: `mailto:${EMAIL}`,
    svg: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={iconClass}>
        <rect x="3" y="5.5" width="18" height="13" rx="1.5" />
        <path d="M3.5 6.5l8.5 6.5 8.5-6.5" />
      </svg>
    ),
  },
  {
    label: "Phone",
    href: `tel:${PHONE.replace(/\s/g, "")}`,
    svg: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={iconClass}>
        <path d="M6.6 3.5h3l1.5 4.2-2 1.3a12 12 0 0 0 5.9 5.9l1.3-2 4.2 1.5v3a2 2 0 0 1-2.2 2A17.5 17.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z" />
      </svg>
    ),
  },
];

// The upright between the credit line's parts, desktop only
const Bar = () => (
  <span aria-hidden="true" className="hidden px-3 lg:inline">
    |
  </span>
);

const Footer = () => {
  return (
    <footer className="bg-deep text-white">
      {/* Feed strip */}
      <div className="flex justify-center gap-[5px] overflow-hidden border-t-[5px] border-deep">
        {tiles.map((tile, i) => (
          <a
            key={i}
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={i === 0 ? "Muse Method on Instagram" : undefined}
            aria-hidden={i === 0 ? undefined : true}
            tabIndex={i === 0 ? undefined : -1}
            className="relative size-[216px] shrink-0 transition-opacity duration-500 hover:opacity-80"
          >
            <Image src={tile} alt="" fill sizes="216px" className="object-cover" />
          </a>
        ))}
      </div>

      <div className="mx-auto grid max-w-[1200px] items-start gap-y-10 px-6 pt-16 text-center md:grid-cols-3 md:px-[48px] md:pt-20 md:text-left">
        <nav aria-label="Footer" className="mx-auto grid grid-flow-col grid-rows-3 gap-x-[30px] gap-y-[7px] md:mx-0 md:w-max">
          {nav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="min-w-[79px] font-body text-[12px] font-medium uppercase leading-[26px] tracking-[0.14em] transition-colors hover:text-gold"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <ul className="flex justify-center gap-[22px] md:mt-[19px]">
          {icons.map((icon) => (
            <li key={icon.label}>
              <a
                href={icon.href}
                aria-label={icon.label}
                {...(icon.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="block transition-colors hover:text-gold"
              >
                {icon.svg}
              </a>
            </li>
          ))}
        </ul>

        <address className="mx-auto w-[230px] text-center font-body text-[11px] font-normal not-italic leading-[18px] text-white md:mt-[13px] md:mr-[15px]">
          Muse Method Agency
          <br />
          <a href={`mailto:${EMAIL}`} className="transition-colors duration-300 hover:text-gold motion-reduce:transition-none">{EMAIL}</a>
          <br />
          <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="transition-colors duration-300 hover:text-gold motion-reduce:transition-none">{PHONE}</a>
        </address>
      </div>

      <p
        aria-hidden="true"
        className="mt-12 select-none overflow-hidden whitespace-nowrap text-center font-display text-[min(15.7vw,214px)] font-normal italic leading-[0.9] text-white"
      >
        Muse Method
      </p>

      {/* One line on desktop; on phones and tablets each part has its own
          line, with room to tap the links */}
      <div className="mt-[5px] bg-white px-6 py-9 text-center font-body text-[11px] font-medium uppercase leading-[18px] tracking-[0.1em] text-black lg:flex lg:min-h-[41px] lg:items-center lg:justify-center lg:py-0 lg:tracking-[0.12em]">
        <div className="flex flex-col items-center gap-2 lg:flex-row lg:gap-0">
          <p>
            <span className="block lg:inline">All rights reserved.</span>{" "}
            <span className="block lg:inline">Muse Method Agency &copy; {YEAR}</span>
          </p>
          <Bar />
          <Link href="/privacy" className="py-2 underline-offset-2 transition-colors duration-300 hover:text-deep hover:underline motion-reduce:transition-none lg:py-0">
            Privacy policy
          </Link>
          <Bar />
          <p>
            Website designed by{" "}
            <a href="https://hasnainwebstudio.com" target="_blank" rel="noopener" className="inline-block underline-offset-2 transition-colors duration-300 hover:text-deep hover:underline motion-reduce:transition-none">
              Hasnain Webstudio
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
