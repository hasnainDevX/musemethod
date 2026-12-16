import Image from "next/image";
import marble from "../../assets/work/leather-pouch-marble.jpg";

// Client notes, laid out like The Vogue Veil's "love notes" (measured at
// 1366x768): a photo at 40% over black fills the screen and holds still,
// with the title centred on it (a 100px script word over a serif line), while
// cream 454px cards scroll up over it, alternating left and right (100px,
// 775px and 212px in from the left), their tops about 349px and 297px apart
// so the two sides overlap. The first card starts 168px above the bottom of
// the title screen. Each card: 40px padding, a 35px serif quote with tight lines, a
// 12px paragraph and the client's name in small spaced capitals. Their
// script is Bodoni italic here, their serif our hairline Newsreader.
//
// PLACEHOLDERS: Muse Method has no client reviews yet. Replace these with
// real words from Amija's clients before launch. Never invent quotes here.

const notes = [
  {
    quote: "[A real note from a Muse Method client, in their own words.]",
    body: "[Two or three lines on what it was like to work together: how it started, what changed, how it feels to open their Instagram now.]",
    name: "[Client name · Business]",
    place: "lg:ml-[7.4%]",
  },
  {
    quote: "[A second client's note, about what changed for their brand.]",
    body: "[A few lines in their words. Ideally one real detail: an enquiry, a launch, a post that did well.]",
    name: "[Client name · Business]",
    place: "lg:ml-[57.4%]",
  },
  {
    quote: "[A third note, ideally from a different kind of business.]",
    body: "[A few lines in their words about the shoot, the strategy or the day to day.]",
    name: "[Client name · Business]",
    place: "lg:ml-[15.7%] lg:-mt-[49px]",
  },
];

const ClientNotes = () => {
  return (
    <section aria-labelledby="notes-heading" className="relative isolate bg-black text-dark section-shadow">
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
          <span className="mt-3 block font-hairline text-[34px] font-extralight leading-[1.05] lg:text-[56px]">
            from the brands behind the work
          </span>
        </h2>
      </div>

      <ul className="relative z-10 -mt-[168px] flex flex-col gap-8 px-5 pb-24 lg:gap-0 lg:px-0 lg:pb-[156px]">
        {notes.map((note) => (
          <li
            key={note.quote}
            className={`bg-light p-8 sm:w-[454px] sm:max-lg:mx-auto lg:min-h-[346px] lg:p-10 ${note.place}`}
          >
            <figure>
              <blockquote>
                <p className="font-hairline text-[30px] font-light leading-[0.95] lg:text-[35px]">
                  &ldquo;{note.quote}&rdquo;
                </p>
                <p className="mt-[10px] font-body text-[12px] font-light leading-[1.6]">
                  {note.body}
                </p>
              </blockquote>
              <figcaption className="mt-5 font-body text-[12px] font-normal uppercase tracking-[0.1em]">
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
