import Image from "next/image";
import marble from "../../assets/work/leather-pouch-marble.jpg";

// Client notes, laid out like The Vogue Veil's "love notes" (measured at
// 1366x768): a photo at 40% over black fills the screen and holds still,
// with the title centred on it (a 100px script word over a serif line), while
// cream 454px cards scroll up over it, alternating left and right (100px,
// 775px and 212px in from the left), their tops about 349px and 297px apart
// in theirs. The first card starts 168px above the bottom of the title
// screen. Spaced like the portfolio's client spotlight rather than theirs:
// the cards no longer overlap each other (112px apart), each is 480px wide
// with 48-56px inside, the gold hairline frame, and room between the quote,
// the words and the name. Their script is Bodoni italic here, and their
// serif is Bodoni too.
//
// SAMPLE COPY: the clients and words below are made-up stand-ins so the page
// reads as finished. They are not real clients or real reviews. Swap in real
// names and words (with each client's OK) before the site goes live.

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
    place: "lg:ml-[57.4%]",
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
    <section aria-labelledby="notes-heading" className="relative isolate bg-dark text-dark">
      {/* The title screen: holds still while the cards scroll over it.
          --nav-h is the pinned nav bar's height (set on the page) */}
      <div className="sticky top-[var(--nav-h,0px)] h-[calc(100svh_-_var(--nav-h,0px))] overflow-hidden">
        <Image
          src={marble}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-40"
        />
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
            className={`relative bg-light px-8 py-11 sm:w-[480px] sm:max-lg:mx-auto lg:px-12 lg:py-14 ${note.place}`}
          >
            {/* The brand's one frame: a gold hairline set in from the edge */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[10px] border border-gold/60"
            />
            <figure className="relative">
              <blockquote>
                <p className="type-quote">
                  &ldquo;{note.quote}&rdquo;
                </p>
                <p className="mt-6 type-body">
                  {note.body}
                </p>
              </blockquote>
              <figcaption className="mt-8 type-label">
                {note.name}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ClientNotes;
