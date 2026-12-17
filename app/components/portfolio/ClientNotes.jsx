import Image from "next/image";
import marble from "../../assets/work/leather-pouch-marble.jpg";

const notes = [
  {
    quote: "She made our little salon look like the place we always pictured.",
    body: "We came to Muse Method with a feed full of before-and-afters and no plan. Amija built a monthly rhythm around our stylists, our space and our regulars, and now new clients tell us they found us on Instagram.",
    name: "Hannah W. · Wren Hair Atelier",
    place: "lg:ml-[7.4%]",
  },
  {
    quote: "Every post sounds like us now, only clearer.",
    body: "The strategy session alone changed how I talk about my jewellery. The captions are warm, the photos are consistent, and I no longer sit up at night wondering what to post.",
    name: "Aisha B. · Aster Lane Jewellery",
    place: "lg:ml-auto lg:mr-[7.4%]",
  },
  {
    quote: "The calmest shoot day I have ever had.",
    body: "Amija planned every shot ahead, so on the day we simply worked through the list. We left with product photos, reels and behind-the-scenes clips for the whole season.",
    name: "Camille D. · Cedar & Salt Body Co.",
    place: "lg:ml-[15.7%]",
  },
];

const ClientNotes = () => {
  return (
    <section aria-labelledby="notes-heading" className="relative isolate bg-black text-dark">
      <div className="sticky top-[var(--nav-h,0px)] h-[calc(100svh_-_var(--nav-h,0px))] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={marble}
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-40"
          />
        </div>
        <h2
          id="notes-heading"
          className="absolute inset-x-5 top-1/2 -translate-y-1/2 text-center text-light"
        >
          <span className="block font-display text-[64px] font-normal italic leading-[0.9] lg:text-[100px]">
            kind words
          </span>
          <span className="mt-3 block type-h2">
            from the brands behind the work
          </span>
        </h2>
      </div>

      <ul className="relative z-10 -mt-[168px] flex flex-col gap-10 px-5 pb-24 lg:gap-28 lg:px-0 lg:pb-[156px]">
        {notes.map((note) => (
          <li
            key={note.quote}
            className={`relative w-full max-w-[520px] bg-deep px-10 py-16 text-center text-light sm:max-lg:mx-auto sm:px-16 lg:px-20 lg:py-[88px] ${note.place}`}
          >
            {/* The brand's one frame: a gold hairline set in from the edge */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[10px] border border-gold/60"
            />
            <figure className="relative">
              <blockquote>
                <p className="mx-auto max-w-[330px] font-display text-[19px] italic leading-[1.4] lg:text-[21px]">
                  &ldquo;{note.quote}&rdquo;
                </p>
                <p className="mt-7 font-body text-[14px] font-light leading-[1.75] text-light/85 lg:text-[15px]">
                  {note.body}
                </p>
              </blockquote>
              <figcaption className="mt-8 font-body text-[11px] font-medium uppercase tracking-[0.14em] text-gold">
                &ndash; {note.name}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ClientNotes;
