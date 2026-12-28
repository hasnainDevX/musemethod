import Image from "next/image";
import marble from "../../assets/work/leather-pouch-marble.jpg";

// Real client words, sent by Amija on 18 Dec 2026, trimmed to whole
// sentences (Mildred's second one drops its opening clause). Each page uses
// different sentences, so no line repeats where two sections meet.
const notes = [
  {
    quote: "She took my ideas and vision and turned them into something professional, organized, and easy to navigate.",
    body: "I truly appreciate the time, creativity, and attention to detail she put into making everything come together. She made the process feel effortless, and I couldn’t be happier with how everything turned out.",
    name: "Niya’s Takeout",
    work: "Content strategy and Notion portal",
    place: "lg:ml-[7.4%]",
  },
  {
    quote: "She helped me look at my brand from a more strategic perspective while keeping authenticity at the center.",
    body: "I appreciated her creativity, fresh perspective, and the thought she put into developing my personal brand and content strategy.",
    name: "Mildred Estrada",
    work: "Brand strategy and content",
    place: "lg:ml-auto lg:mr-[7.4%]",
  },
];

const ClientNotes = () => {
  return (
    <section aria-labelledby="notes-heading" className="relative isolate bg-black text-black">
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
          className="absolute inset-x-5 top-1/2 -translate-y-1/2 text-center text-white"
        >
          <span className="block font-display text-[64px] font-semibold leading-[0.9] lg:text-[100px]">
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
            className={`relative w-full max-w-[520px] bg-deep px-10 py-16 text-center text-white sm:max-lg:mx-auto sm:px-16 lg:px-20 lg:py-[88px] ${note.place}`}
          >
            {/* The brand's one frame: a gold hairline set in from the edge */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[10px] border border-gold/60"
            />
            <figure className="relative">
              <blockquote>
                <p className="mx-auto max-w-[330px] font-display text-[19px] leading-[1.4] lg:text-[21px]">
                  &ldquo;{note.quote}&rdquo;
                </p>
                <p className="mt-7 font-body text-[14px] font-normal leading-[1.75] text-white lg:text-[15px]">
                  {note.body}
                </p>
              </blockquote>
              <figcaption className="mt-8 font-body text-[12px] font-medium uppercase tracking-[0.14em] text-white">
                {note.name}
                <span className="mt-2 block font-normal normal-case tracking-normal text-white">{note.work}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ClientNotes;
