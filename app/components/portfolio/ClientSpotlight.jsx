import Image from "next/image";
import paper from "../../assets/textures/paper-fibre.jpeg";
import amber from "../../assets/work/amber-flatlay.jpg";
import lotion from "../../assets/work/body-lotion-flower.jpg";
import clawClip from "../../assets/work/pink-tube-claw-clip.jpg";
import pouchBracelet from "../../assets/work/leather-pouch-bracelet.jpg";

// Client spotlight, laid out like NC Create's homepage testimonial (measured
// at 1366px): a 770px band of white paper, one client's words centred in it
// (a 20px display line spaced 2px, then a 19px serif story in a 541px column
// ending with their name), and four photos of that client's work scattered
// around it, unturned and unframed: 181x257 and 183x239 on the left, 193x274
// on the right, and a 195x274 one low on the right that hangs past the bottom
// edge over the dark section below. Positions are kept relative to the
// centre so the photos never run into the text. Below 1280px the photos sit
// two above and two below the words.
//
// PLACEHOLDERS: no client story yet. Replace the [bracketed] text and the
// photos with one real client's words and their content before launch.
// Never invent quotes here.

const above = [
  {
    photo: amber,
    alt: "[Client photo] Sunscreen, lip balm and an amber flower bracelet on a white table",
    size: "aspect-[181/257] xl:left-[calc(50%_-_451px)] xl:top-[229px] xl:w-[181px]",
  },
  {
    photo: clawClip,
    alt: "[Client photo] A pink tube and a black claw clip on a tan backdrop",
    size: "mt-10 aspect-[193/274] xl:mt-0 xl:left-[calc(50%_+_370px)] xl:top-[431px] xl:w-[193px]",
  },
];

const below = [
  {
    photo: lotion,
    alt: "[Client photo] A bottle of body lotion beside a pink flower",
    size: "aspect-[183/239] xl:left-[calc(50%_-_553px)] xl:top-[568px] xl:w-[183px]",
  },
  {
    photo: pouchBracelet,
    alt: "[Client photo] A leather pouch and a beaded bracelet on white marble",
    size: "mt-10 aspect-[195/274] xl:mt-0 xl:left-[calc(50%_+_192px)] xl:top-[741px] xl:w-[195px]",
  },
];

const Tiles = ({ tiles }) => (
  <ul className="mx-auto grid max-w-[420px] grid-cols-2 items-start gap-x-5 xl:contents">
    {tiles.map((tile) => (
      <li key={tile.alt} className={`relative overflow-hidden bg-dark xl:absolute ${tile.size}`}>
        <Image src={tile.photo} alt={tile.alt} fill sizes="(min-width: 1280px) 195px, 45vw" className="object-cover" />
      </li>
    ))}
  </ul>
);

const ClientSpotlight = () => {
  return (
    <section
      aria-labelledby="spotlight-heading"
      className="relative z-10 isolate bg-white px-5 py-20 text-dark xl:h-[770px] xl:p-0"
    >
      {/* Paper texture under a white wash (the wash sets how much shows) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <Image src={paper} alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-white/70" />
      </div>

      <h2 id="spotlight-heading" className="sr-only">
        Client spotlight
      </h2>

      <Tiles tiles={above} />

      <figure className="mx-auto my-14 max-w-[541px] text-center xl:my-0 xl:pt-[174px]">
        <blockquote>
          <p className="mx-auto max-w-[399px] font-display text-[20px] font-normal leading-[1.2] tracking-[0.1em]">
            &ldquo;[One line from the client that sums it up, in their own words.]&rdquo;
          </p>
          <p className="mt-7 font-hairline text-[19px] font-light leading-[1.3]">
            [Their story in a few sentences: where the brand was before, what
            we made together, and what it opened up for them. One real result
            if there is one.]
          </p>
          <p className="mt-6 font-hairline text-[19px] font-light leading-[1.3]">
            [A second short paragraph: how it feels to show up online now, and
            what they can picture next for the brand.]
          </p>
        </blockquote>
        <figcaption className="mt-6 font-hairline text-[19px] font-light italic leading-[1.3]">
          &ndash; [Client name, Business]
        </figcaption>
      </figure>

      <Tiles tiles={below} />
    </section>
  );
};

export default ClientSpotlight;
