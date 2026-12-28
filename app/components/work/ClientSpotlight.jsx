import Image from "next/image";
import paper from "../../assets/textures/paper-fibre.jpeg";
import elote from "../../assets/clients/niyas-takeout-elote.jpg";
import nachos from "../../assets/clients/niyas-takeout-nachos.jpg";
import kitchen from "../../assets/clients/niyas-takeout-kitchen.jpg";
import flashSale from "../../assets/clients/niyas-takeout-flash-sale.jpg";

// Client spotlight, laid out like NC Create's homepage testimonial (measured
// at 1366px): a 770px band of white paper, one client's words centred in it
// (a 20px display line spaced 2px, then a 19px serif story in a 541px column
// ending with their name), and four photos of that client's work scattered
// around it, unturned and unframed: 181x257 and 183x239 on the left, 193x274
// on the right, and a 195x274 one on the right. Theirs hangs past the bottom
// edge; here every photo stays inside the band so none covers the next
// section's title. Positions are kept relative to the centre, 48px or more
// clear of the text. Below 1280px the photos sit
// two above and two below the words. The widths are NC Create's; the photos
// are Instagram posts, so they keep the posts' 4:5 shape and show whole.
//
// The words are Niya's real testimonial (18 Dec 2026), trimmed to whole
// sentences, and the four photos are posts Amija made for Niya's Takeout
// (her Drive, 18 Dec 2026).

const above = [
  {
    photo: elote,
    alt: "A Niya’s Takeout post: street corn, tacos and two dipping sauces on foil",
    size: "aspect-[4/5] xl:left-[calc(50%_-_500px)] xl:top-[96px] xl:w-[181px]",
  },
  {
    photo: kitchen,
    alt: "A Niya’s Takeout post: spring onions being chopped in a home kitchen",
    size: "mt-10 aspect-[4/5] xl:mt-0 xl:left-[calc(50%_+_370px)] xl:top-[490px] xl:w-[193px]",
  },
];

const below = [
  {
    photo: flashSale,
    alt: "A Niya’s Takeout flash sale post for mini cheesy pot pies",
    size: "aspect-[4/5] xl:left-[calc(50%_-_553px)] xl:top-[430px] xl:w-[183px]",
  },
  {
    photo: nachos,
    alt: "A Niya’s Takeout post: four trays of loaded nachos, dated 9/28",
    size: "mt-10 aspect-[4/5] xl:mt-0 xl:left-[calc(50%_+_330px)] xl:top-[150px] xl:w-[195px]",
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
      className="relative z-10 isolate bg-white px-6 py-24 text-black xl:h-[830px] xl:p-0"
    >
      {/* Paper texture under a white wash (the wash sets how much shows) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <Image src={paper} quality={50} alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-white/70" />
      </div>

      <h2 id="spotlight-heading" className="sr-only">
        Client spotlight
      </h2>

      <Tiles tiles={above} />

      <figure className="mx-auto my-14 max-w-[541px] text-center xl:my-0 xl:pt-[200px]">
        <blockquote>
          <p className="mx-auto max-w-[399px] type-quote">
            &ldquo;She took my ideas and vision and turned them into something
            professional, organized, and easy to navigate.&rdquo;
          </p>
          <p className="mt-7 type-body">
            I truly appreciate the time, creativity, and attention to detail
            she put into making everything come together. She made the process
            feel effortless, and I couldn&rsquo;t be happier with how
            everything turned out.
          </p>
          <p className="mt-6 type-body">
            I would definitely recommend Amija&rsquo;s services to anyone
            looking to bring their business vision to life.
          </p>
        </blockquote>
        <figcaption className="mt-6 type-label">
          Niya&rsquo;s Takeout
        </figcaption>
      </figure>

      <Tiles tiles={below} />
    </section>
  );
};

export default ClientSpotlight;
