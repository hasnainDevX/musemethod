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
// their site.

const INSTAGRAM = "https://www.instagram.com/musemethod.agency/";

const work = [
  { title: "Suncare", label: "Product photography", a: sunscreenA, b: sunscreenB },
  { title: "Leather Goods", label: "Product photography", a: leatherA, b: leatherB },
  { title: "Hair Care", label: "Product photography", a: hairA, b: hairB },
  { title: "Body Care", label: "Product photography", a: bodyA, b: bodyB },
];

const FeaturedWork = () => {
  return (
    <section
      id="portfolio"
      aria-labelledby="work-heading"
      className="relative scroll-mt-20 bg-white px-6 py-24 text-dark section-shadow lg:px-[64px] lg:py-section"
    >
      <Reveal>
        <h2
          id="work-heading"
          className="font-display text-[48px] font-normal leading-none lg:text-[60px]"
        >
          Featured <em className="italic">Work</em>
        </h2>
      </Reveal>

      <ul className="mt-14 grid gap-x-[35px] gap-y-16 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
        {work.map((item, i) => (
          <Reveal as="li" key={item.title} delay={i * 100}>
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="group block text-center"
            >
              <div className="relative aspect-[275/346] overflow-hidden bg-dark/10">
                <Image
                  src={item.a}
                  alt={`${item.title} product photo by Muse Method`}
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
                <Image
                  src={item.b}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
                />
              </div>
              <p className="mt-[28px] font-body text-[12px] font-medium uppercase leading-[1.5] tracking-[0.14em] text-dark-muted">
                {item.label}
              </p>
              <h3 className="mt-[10px] font-display text-[30px] font-normal leading-none">
                {item.title}
              </h3>
            </a>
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
