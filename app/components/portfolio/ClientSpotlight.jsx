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
// on the right, and a 195x274 one on the right. Theirs hangs past the bottom
// edge; here every photo stays inside the band so none covers the next
// section's title. Positions are kept relative to the centre, 48px or more
// clear of the text. Below 1280px the photos sit
// two above and two below the words.
//
// SAMPLE COPY: the clients and words below are made-up stand-ins so the page
// reads as finished. They are not real clients or real reviews. Swap in real
// names and words (with each client's OK) before the site goes live.

const above = [
  {
    photo: amber,
    alt: "Sunscreen, lip balm and an amber flower bracelet on a white table",
    size: "aspect-[181/257] xl:left-[calc(50%_-_500px)] xl:top-[96px] xl:w-[181px]",
  },
  {
    photo: clawClip,
    alt: "A pink tube and a black claw clip on a tan backdrop",
    size: "mt-10 aspect-[193/274] xl:mt-0 xl:left-[calc(50%_+_370px)] xl:top-[490px] xl:w-[193px]",
  },
];

const below = [
  {
    photo: lotion,
    alt: "A bottle of body lotion beside a pink flower",
    size: "aspect-[183/239] xl:left-[calc(50%_-_553px)] xl:top-[430px] xl:w-[183px]",
  },
  {
    photo: pouchBracelet,
    alt: "A leather pouch and a beaded bracelet on white marble",
    size: "mt-10 aspect-[195/274] xl:mt-0 xl:left-[calc(50%_+_330px)] xl:top-[150px] xl:w-[195px]",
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
      className="relative z-10 isolate bg-white px-6 py-24 text-dark xl:h-[830px] xl:p-0"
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

      <figure className="mx-auto my-14 max-w-[541px] text-center xl:my-0 xl:pt-[200px]">
        <blockquote>
          <p className="mx-auto max-w-[399px] type-quote">
            &ldquo;Muse Method gave my brand a voice I didn&rsquo;t know it had.&rdquo;
          </p>
          <p className="mt-7 type-body">
            Before we started, Instagram was an afterthought: a few product
            photos, posted whenever I remembered. Amija began with a strategy
            call, then planned a shoot around our best sellers and the soft
            colours of our packaging.
          </p>
          <p className="mt-6 type-body">
            Now the feed feels like walking into our shop. Customers comment on
            the photos, friends ask who makes our content, and I finally feel
            proud to share our page.
          </p>
        </blockquote>
        <figcaption className="mt-6 type-label">
          &ndash; Priya S., Maison Verelle Skincare
        </figcaption>
      </figure>

      <Tiles tiles={below} />
    </section>
  );
};

export default ClientSpotlight;
