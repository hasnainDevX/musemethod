import Image from "next/image";
import Button from "../Button";
import amijaLaptop from "../../assets/team/amija-laptop.jpg";
import necklacePouch from "../../assets/work/necklace-pouch.jpg";
import creatorKit from "../../assets/work/creator-kit-flatlay.jpg";

// One row per offer, laid out like The Frosted Touch's services rows
// (measured at 1366px): a 412px text column and a 376x412 photo in a 1px
// frame, 135px apart, sides swapping row to row. Each text column has a 40px
// serif title, a short paragraph, a 340px list of what's included with a
// hairline above and below every item (43px apart), then a 200px button. A
// 731px grey rule closes each row.
// Copy comes from Muse Method's Pricing + Service Guide and Content Shoot
// Service Guide (Canva).

const offers = [
  {
    id: "management",
    title: "Social Media Management",
    body: "Your Instagram, planned, created and run for you, so your feed communicates what your brand offers while you run the business. Packages start at $425 a month.",
    includes: [
      "Social media strategy",
      "Monthly content calendar",
      "Three posts a week + stories",
      "Captions, copy + hashtags",
      "Audience engagement",
      "Monthly report + walk-through call",
    ],
    cta: "Hand over your Instagram",
    photo: amijaLaptop,
    alt: "Amija holding an open laptop in the studio",
  },
  {
    id: "content",
    title: "Done-For-You Content",
    body: "Carousels and reels created for your brand, captions included, ready to post. For brands that want polished content without handing over the whole account. Packages start at $225.",
    includes: [
      "Starter: 12 carousels + 6 reels",
      "Growth: 24 carousels + 12 reels",
      "Captions included",
      "Ready to post",
    ],
    cta: "Fill your feed with intention",
    photo: necklacePouch,
    alt: "A gold necklace on a black pouch, shot for a client",
  },
  {
    id: "shoots",
    title: "Content Shoots + UGC",
    body: "Photo and video created for your socials. Every shoot starts with a pre-shoot planning call, so we arrive knowing what your feed needs.",
    includes: [
      "Content Studio: 1-hour shoot",
      "10 edited photos + 15 clips",
      "Content Muse: 2-hour shoot",
      "15 edited photos + 20 clips",
      "Extended usage rights (Muse)",
      "Pre-shoot planning call",
    ],
    extraTitle: "UGC options:",
    extra: ["UGC videos from $125", "UGC photos from $75"],
    cta: "Plan your shoot day",
    photo: "/videos/bts-courtyard-shoot-poster.jpg",
    alt: "A photographer shooting content in a sunny courtyard",
  },
  {
    id: "strategy",
    title: "Content + Brand Strategy",
    body: "A clear plan to build from. Content strategy starts at $250 and brand strategy at $300, and both finish with a live walk-through call.",
    includes: [
      "Content pillars + platform plan",
      "Feed mockup + 30-day calendar",
      "Brand positioning",
      "Audience profiles",
      "Voice + tone guide",
      "4-week roadmap",
    ],
    cta: "Give every post a purpose",
    photo: "/videos/amija-typing-closeup-poster.jpg",
    alt: "Amija typing on a laptop at a bright desk",
  },
  {
    id: "audits",
    title: "Audits + Consulting Calls",
    body: "Not ready for monthly support? Start with an Instagram audit, delivered within 24 to 48 hours, or book a call to ask anything about your account.",
    includes: [
      "Instagram audit, around $75",
      "Live Loom presentation",
      "Strategic recommendations",
      "Your next steps",
      "Consulting call, up to 45 minutes",
      "Calls around $55",
    ],
    cta: "See your feed with fresh eyes",
    photo: creatorKit,
    alt: "A laptop, phone and camera laid out on grass",
  },
];

const ServiceDetails = () => {
  return (
    <section aria-label="Services and packages" className="bg-white text-dark">
      {offers.map((offer, i) => (
        <article
          key={offer.id}
          id={offer.id}
          aria-labelledby={`${offer.id}-title`}
          className="scroll-mt-6"
        >
          <div className="mx-auto grid max-w-[923px] gap-12 px-6 py-20 lg:grid-cols-[412px_376px] lg:items-center lg:justify-between lg:gap-x-[135px] lg:px-0 lg:py-[82px]">
            <div className={i % 2 ? "lg:order-2" : ""}>
              <h2
                id={`${offer.id}-title`}
                className="font-display text-[34px] font-normal leading-[1.1] tracking-[-0.03em] lg:text-[40px]"
              >
                {offer.title}
              </h2>
              <p className="mt-4 font-body text-[16px] font-normal leading-[1.5]">
                {offer.body}
              </p>
              <ul className="mt-[30px] max-w-[340px] border-b border-dark">
                {offer.includes.map((item) => (
                  <li
                    key={item}
                    className="flex min-h-[43px] items-center border-t border-dark py-2 font-body text-[13px] font-medium uppercase leading-[1.4] tracking-[0.06em]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              {offer.extra && (
                <div className="mt-7">
                  <p className="font-body text-[13px] font-medium uppercase tracking-[0.06em]">
                    {offer.extraTitle}
                  </p>
                  <ul className="mt-2 list-disc pl-5 font-body text-[16px] leading-[1.5]">
                    {offer.extra.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
              <Button href="/#inquire" className="mt-12 min-w-[200px]">
                {offer.cta}
              </Button>
            </div>

            <div
              className={`relative aspect-[376/412] w-full max-w-[376px] border border-dark ${i % 2 ? "lg:order-1" : ""}`}
            >
              <Image
                src={offer.photo}
                alt={offer.alt}
                fill
                sizes="(min-width: 1024px) 376px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <hr className="mx-auto h-px w-[731px] max-w-[calc(100%-48px)] border-0 bg-dark/45" />
        </article>
      ))}
    </section>
  );
};

export default ServiceDetails;
