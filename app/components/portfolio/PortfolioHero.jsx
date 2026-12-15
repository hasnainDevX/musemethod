import Image from "next/image";
import Button from "../Button";
import amber from "../../assets/work/amber-flatlay.jpg";
import lotion from "../../assets/work/body-lotion-flower.jpg";
import brewBox from "../../assets/work/brew-box-iced-coffee.jpg";
import creatorKit from "../../assets/work/creator-kit-flatlay.jpg";
import pouchBracelet from "../../assets/work/leather-pouch-bracelet.jpg";
import pouchMarble from "../../assets/work/leather-pouch-marble.jpg";
import pouchSunlight from "../../assets/work/leather-pouch-sunlight.jpg";
import necklace from "../../assets/work/necklace-pouch.jpg";
import shampoo from "../../assets/work/palo-santo-shampoo.jpg";
import pinkTube from "../../assets/work/pink-tube-claw-clip.jpg";
import sunglasses from "../../assets/work/sunscreen-sunglasses.jpg";
import swimwear from "../../assets/work/sunscreen-swimwear.jpg";

// Portfolio opening, laid out like Willow & White Studio's home page
// (measured at 1366px): straight under the nav, a full-width strip of
// 256x387 photos with 5px corners, 12px apart, drifting left in an endless
// loop (theirs moves ~71px a second; 14 photos x 268px in 53s matches it).
// Below it, a 28px light serif statement on the left with one word in
// italics, and 170px lower on the right a 16px paragraph and an outlined
// button with an arrow. Real Muse Method shoot photos only. Draft copy.

const photos = [
  { src: brewBox, alt: "An iced latte held up in front of a coffee shop sign" },
  { src: pouchSunlight, alt: "A leather pouch and a beaded bracelet in a stripe of sunlight" },
  { src: swimwear, alt: "Sunscreen and sunglasses on a bright printed swimsuit" },
  { src: necklace, alt: "A gold heart necklace spilling from a black velvet pouch" },
  { src: lotion, alt: "A bottle of body lotion beside a pink daisy" },
  { src: "/videos/bts-archway-shoot-poster.jpg", alt: "A model posing under a stone archway on shoot day" },
  { src: shampoo, alt: "A hand holding a coral shampoo tube against a linen curtain" },
  { src: pouchMarble, alt: "A leather pouch propped against white marble" },
  { src: amber, alt: "Sunscreen, lip balm and an amber flower bracelet on a white table" },
  { src: creatorKit, alt: "A laptop, phone and camera kit laid out on green grass" },
  { src: pinkTube, alt: "A pink tube, a claw clip and a crystal on a tan backdrop" },
  { src: "/videos/bts-courtyard-shoot-poster.jpg", alt: "Filming a model in a sunny courtyard on shoot day" },
  { src: sunglasses, alt: "A bottle of sunscreen under a pair of sunglasses" },
  { src: pouchBracelet, alt: "A leather pouch and a beaded bracelet on a white stone block" },
];

const ArrowUpRight = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 12 12"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    className="size-[11px]"
  >
    <path d="M2.5 9.5l7-7M4 2.5h5.5V8" />
  </svg>
);

const PortfolioHero = () => {
  return (
    <section aria-labelledby="portfolio-heading" className="bg-white text-dark">
      {/* The strip: two identical halves sliding left by one half (see
          @keyframes marquee); only the first half is read out */}
      <div className="overflow-hidden">
        <ul
          aria-label="Photos from recent shoots"
          className="flex w-max animate-[marquee_53s_linear_infinite] motion-reduce:animate-none"
        >
          {[0, 1].map((half) =>
            photos.map((photo, i) => (
              <li
                key={`${half}-${i}`}
                aria-hidden={half > 0 || undefined}
                className="relative mr-3 aspect-[256/387] w-[180px] shrink-0 overflow-hidden rounded-[5px] bg-light lg:w-[256px]"
              >
                <Image
                  src={photo.src}
                  alt={half > 0 ? "" : photo.alt}
                  fill
                  priority={half === 0 && i < 6}
                  sizes="(min-width: 1024px) 256px, 180px"
                  className="object-cover"
                />
              </li>
            ))
          )}
        </ul>
      </div>

      <div className="mx-auto grid max-w-[1200px] gap-8 px-5 pt-6 pb-20 md:px-[45px] lg:grid-cols-2 lg:gap-x-16 lg:pt-[21px] lg:pb-[104px]">
        <div className="max-w-[545px]">
          <h1
            id="portfolio-heading"
            className="font-hairline text-[25px] font-light leading-[1.36] tracking-[-0.01em] lg:text-[28px]"
          >
            Selected work, from strategy to shoot day.
          </h1>
          <p className="mt-6 font-hairline text-[25px] font-light leading-[1.36] tracking-[-0.01em] lg:mt-[30px] lg:text-[28px]">
            How we help beauty, fashion and lifestyle brands show up online
            with more <em className="italic">intention</em>.
          </p>
        </div>

        <div className="lg:max-w-[378px] lg:pt-[170px]">
          <p className="font-body text-[15px] font-normal leading-[1.6] lg:text-[16px]">
            Every project starts with strategy, so the content we create looks
            like your brand and works for your business. Here are a few of the
            stories we&apos;ve helped tell.
          </p>
          <Button href="/#inquire" className="mt-6">
            Let&apos;s make yours next
            <ArrowUpRight />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PortfolioHero;
