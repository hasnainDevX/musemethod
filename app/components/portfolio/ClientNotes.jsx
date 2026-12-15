import Button from "../Button";

// "Notes from the people behind the brands", laid out like Just Psalm's
// (measured at 1366px): a 52px hairline-serif heading on the left with an
// italic aside on the right, then three ~320x370 notes, each turned a little
// (-2°, 1.2°, -1°), with a strip of tape across the top, a soft drop shadow
// (0 18px 25px), 48/34/30px padding, a 20px light serif quote, and the
// client's name, business and a link. Their yellow, cream and blue notes are
// our gold, cream and blush.
//
// PLACEHOLDERS: Muse Method has no client reviews yet. Replace these with
// real words from Amija's clients before launch. Never invent quotes here.

const INSTAGRAM = "https://www.instagram.com/musemethod.agency/";

const notes = [
  {
    quote: "[A real note from a Muse Method client, in their own words.]",
    name: "[Client name]",
    business: "[Business · City]",
    link: "See what we made",
    paper: "bg-[color-mix(in_srgb,var(--color-gold)_35%,white)]",
    turn: "-rotate-2",
  },
  {
    quote: "[A second client's note, about what changed for their brand.]",
    name: "[Client name]",
    business: "[Business · City]",
    link: "How we worked together",
    paper: "bg-[color-mix(in_srgb,var(--color-light)_60%,white)]",
    turn: "rotate-[1.2deg] lg:mt-1",
  },
  {
    quote: "[A third note, ideally from a different kind of business.]",
    name: "[Client name]",
    business: "[Business · City]",
    link: "How we worked together",
    paper: "bg-[color-mix(in_srgb,var(--color-deep)_12%,white)]",
    turn: "-rotate-1 lg:mt-1",
  },
];

const ClientNotes = () => {
  return (
    <section
      aria-labelledby="notes-heading"
      className="bg-light px-5 pt-20 pb-24 text-dark lg:pt-[96px] lg:pb-[110px]"
    >
      <div className="mx-auto flex max-w-[1032px] flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2
          id="notes-heading"
          className="max-w-[550px] font-hairline text-[40px] font-extralight leading-[0.95] tracking-[0.02em] lg:text-[52px]"
        >
          Notes from the people behind the brands.
        </h2>
        <p className="font-hairline text-[18px] font-light italic leading-[1.4] text-dark-muted md:text-right lg:text-[20px]">
          What it felt like to work together, in their own words.
        </p>
      </div>

      <ul className="mx-auto mt-16 grid max-w-[1032px] gap-12 md:grid-cols-3 md:gap-[36px] lg:mt-[74px]">
        {notes.map((note) => (
          <li
            key={note.quote}
            className={`relative px-[34px] pt-12 pb-[30px] shadow-[0_18px_25px_rgb(50_40_30_/_0.1)] lg:min-h-[367px] ${note.paper} ${note.turn}`}
          >
            {/* A strip of tape holding the note up */}
            <span
              aria-hidden="true"
              className="absolute -top-3 left-1/2 h-6 w-[110px] -translate-x-1/2 rotate-[-1.5deg] bg-white/55 shadow-[0_1px_2px_rgb(0_0_0_/_0.06)]"
            />
            <figure className="flex h-full flex-col">
              <span aria-hidden="true" className="font-hairline text-[44px] font-light leading-[0.6]">
                &ldquo;
              </span>
              <blockquote className="mt-3 font-hairline text-[20px] font-light leading-[1.45] tracking-[-0.01em]">
                <p>{note.quote}</p>
              </blockquote>
              <figcaption className="mt-auto border-t border-dark/25 pt-4">
                <span className="block font-body text-[14px] font-medium">{note.name}</span>
                <span className="mt-1 block font-body text-[12px] font-normal">{note.business}</span>
                <a
                  href={INSTAGRAM}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block border-b border-current font-body text-[12px] font-medium transition-colors duration-300 hover:text-gold motion-reduce:transition-none"
                >
                  {note.link} →
                </a>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <div className="mt-16 text-center lg:mt-20">
        <Button href="/#inquire">Add your brand to the story</Button>
      </div>
    </section>
  );
};

export default ClientNotes;
