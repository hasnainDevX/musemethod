import Image from "next/image";
import Reveal from "./Reveal";
import sunscreenA from "../assets/work/sunscreen-sunglasses.jpg";
import sunscreenB from "../assets/work/sunscreen-swimwear.jpg";
import leatherA from "../assets/work/leather-pouch-marble.jpg";
import leatherB from "../assets/work/leather-pouch-bracelet.jpg";
import hairA from "../assets/work/palo-santo-shampoo.jpg";
import hairB from "../assets/work/pink-tube-claw-clip.jpg";
import bodyA from "../assets/work/body-lotion-flower.jpg";
import bodyB from "../assets/work/amber-flatlay.jpg";
import Button from "./Button";

// Featured Work, laid out like Soul Coast Creative's portfolio grid (measured
// at 1366px): four 275 x 346 cards, mono label and serif title centred under
// each. On hover a second photo from the same shoot fades in over 0.5s, as on
// their site. On phones the cards drift left to right in a slow loop instead
// of stacking (the second copy of the strip makes the loop seamless, see
// @keyframes marquee-reverse); touching or hovering pauses it.

const INSTAGRAM = "https://www.instagram.com/musemethod.agency/";

const work = [
  { title: "Suncare", label: "Product photography", a: sunscreenA, b: sunscreenB },
  { title: "Leather Goods", label: "Product photography", a: leatherA, b: leatherB },
  { title: "Hair Care", label: "Product photography", a: hairA, b: hairB },
  { title: "Body Care", label: "Product photography", a: bodyA, b: bodyB },
];

const Card = ({ item, sizes, copy = false }) => (
  <a
    href={INSTAGRAM}
    target="_blank"
    rel="noopener noreferrer"
    tabIndex={copy ? -1 : undefined}
    className="group block text-center"
  >
    <div className="relative aspect-[275/346] overflow-hidden bg-black/10">
      <Image
        src={item.a}
        alt={copy ? "" : `${item.title} product photo by Muse Method`}
        fill
        sizes={sizes}
        className="object-cover"
      />
      <Image
        src={item.b}
        alt=""
        fill
        sizes={sizes}
        className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
      />
    </div>
    <p className="mt-[28px] type-label text-dark-muted">{item.label}</p>
    <h3 className="mt-[10px] type-h3">{item.title}</h3>
  </a>
);

const FeaturedWork = () => {
  return (
    <section
      id="portfolio"
      aria-labelledby="work-heading"
      className="relative scroll-mt-20 bg-white px-6 py-24 text-dark lg:px-[64px] lg:py-section"
    >
      <Reveal>
        <h2
          id="work-heading"
          className="type-h2"
        >
          Featured <em className="italic">Work</em>
        </h2>
      </Reveal>

      {/* Phones: a slow strip, edge to edge. With reduced motion it stays
          still and can be swiped instead. */}
      <Reveal className="-mx-6 mt-14 overflow-hidden motion-reduce:overflow-x-auto sm:hidden">
        <ul className="flex w-max animate-[marquee-reverse_40s_linear_infinite] hover:[animation-play-state:paused] active:[animation-play-state:paused] motion-reduce:animate-none">
          {[false, true].map((copy) =>
            work.map((item) => (
              <li
                key={`${item.title}${copy ? "-copy" : ""}`}
                aria-hidden={copy || undefined}
                className="w-[240px] shrink-0 pr-5"
              >
                <Card item={item} sizes="240px" copy={copy} />
              </li>
            )),
          )}
        </ul>
      </Reveal>

      <ul className="mt-14 hidden gap-x-[35px] gap-y-16 sm:grid sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
        {work.map((item, i) => (
          <Reveal as="li" key={item.title} delay={i * 100}>
            <Card
              item={item}
              sizes="(min-width: 1024px) 22vw, 50vw"
            />
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-16 text-center lg:mt-20">
        <Button href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
          See the stories we&apos;ve shot
        </Button>
      </Reveal>
    </section>
  );
};

export default FeaturedWork;
