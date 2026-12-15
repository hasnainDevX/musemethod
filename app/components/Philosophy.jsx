import Image from "next/image";
import Reveal from "./Reveal";
import { Sprig } from "./Ornaments";
import photo from "../assets/work/leather-pouch-sunlight.jpg";
import Button from "./Button";

// Philosophy, laid out like Soul Coast Creative's "My philosophy" band
// (measured at 1366px), scaled up about 1.35x: italic title over a 440 x 570
// photo on the left, three values on the right centred against the photo, on
// oxblood. Values paraphrase the mission in Muse Method's service guides.

const values = [
  {
    title: "Strategy before content",
    body: "Every post starts with a reason. We learn your brand, your audience and your goals first, so your content is planned to resonate with the people you want to reach.",
  },
  {
    title: "No business too small",
    body: "We believe that no matter how big or small a business is, it should be able to build a social media presence. Our packages are made for small businesses.",
  },
  {
    title: "Clear, honest reporting",
    body: "Every management package includes a monthly report and a walk-through call, so you always know what is working and what comes next.",
  },
];

const Philosophy = () => {
  return (
    <section
      aria-labelledby="philosophy-heading"
      className="relative bg-deep px-6 py-24 text-light section-shadow md:py-section"
    >
      <div className="mx-auto max-w-[1140px] md:grid md:grid-cols-[minmax(0,440px)_minmax(0,560px)] md:justify-center md:gap-x-[clamp(48px,10vw,140px)]">
        <div className="relative">
          {/* Gold sprig climbing the photo's left edge */}
          <Sprig className="absolute bottom-[-32px] -left-[90px] z-10 hidden h-[400px] -rotate-[8deg] md:block" />
          <Reveal>
            <h2
              id="philosophy-heading"
              className="font-display text-[56px] font-normal italic leading-none text-gold md:ml-5 md:whitespace-nowrap md:text-[76px]"
            >
              Our philosophy
            </h2>
          </Reveal>
          <div className="relative mt-9 aspect-[440/570] w-full max-w-[440px]">
            <Image
              src={photo}
              alt="Leather pouch and bracelet in afternoon light"
              fill
              sizes="(min-width: 768px) 440px, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-16 md:mt-[100px] md:self-center">
          {values.map((value, i) => (
            <Reveal key={value.title} delay={i * 100} className="mt-14 first:mt-0 md:mt-16">
              <h3 className="font-body text-[14px] font-medium uppercase leading-[1.5] tracking-[0.14em]">
                {value.title}
              </h3>
              <p className="mt-4 font-body text-[17px] font-light leading-[1.75] text-light">
                {value.body}
              </p>
            </Reveal>
          ))}
          <Reveal delay={300} className="mt-14 md:mt-16">
            <Button href="/services" tone="dark">
              Grow with intention
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
