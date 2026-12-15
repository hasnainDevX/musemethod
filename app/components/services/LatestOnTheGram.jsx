import Image from "next/image";
import sunglasses from "../../assets/work/sunscreen-sunglasses.jpg";
import pouch from "../../assets/work/leather-pouch-sunlight.jpg";

// "Latest On The Gram", laid out like The Frosted Touch's (measured at
// 1366px): a centred 40px title, three 325x391 photos 53px apart, each with a
// white 292x126 label box near the bottom (a small INSTAGRAM tag and a 35px
// serif title). Every tile opens Muse Method's Instagram.

const INSTAGRAM = "https://www.instagram.com/musemethod.agency/";

const tiles = [
  {
    title: "Content We Create For Clients",
    photo: sunglasses,
    alt: "Sunscreen and sunglasses styled for a client post",
  },
  {
    title: "Behind The Scenes On Shoot Day",
    photo: "/videos/bts-archway-shoot-poster.jpg",
    alt: "A model posing under a stone archway during a shoot",
  },
  {
    title: "Follow Along For More",
    photo: pouch,
    alt: "A leather pouch in warm sunlight, shot for a client",
  },
];

const LatestOnTheGram = () => {
  return (
    <section
      aria-labelledby="gram-heading"
      className="border-t border-dark bg-white px-6 pt-16 pb-24 text-dark lg:pb-[118px]"
    >
      <h2
        id="gram-heading"
        className="text-center font-display text-[34px] font-normal leading-[1.1] tracking-[-0.03em] lg:text-[40px]"
      >
        Latest On The Gram
      </h2>
      <ul className="mx-auto mt-12 grid max-w-[1081px] gap-8 md:grid-cols-3 lg:gap-[53px]">
        {tiles.map((tile) => (
          <li key={tile.title}>
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block aspect-[325/391] overflow-hidden"
            >
              <Image
                src={tile.photo}
                alt={tile.alt}
                fill
                sizes="(min-width: 768px) 325px, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
              />
              <span className="absolute inset-x-[5.2%] bottom-[6.6%] block bg-white px-4 pt-3 pb-5">
                <span className="block font-body text-[12px] font-medium uppercase tracking-[0.1em]">
                  Instagram
                </span>
                <span className="mt-2 block font-display text-[26px] font-normal leading-none tracking-[-0.03em] lg:text-[30px]">
                  {tile.title}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default LatestOnTheGram;
