import Button from "../Button";
import Reveal from "../Reveal";

// "Sound like you?", laid out like Just Psalm Agency's sticky-note section
// (measured at 1366px, in a 1041px frame): the heading on the left, an
// italic line centred under it, then six notes in three staggered columns.
// In the brand's look rather than theirs: straight oxblood cards (no tilt, no
// pastels) with the gold hairline frame, a gold italic numeral and cream
// Montserrat lines. An italic aside, a small caption and a centred closing
// line finish it.
// Draft copy, for the final copy pass.

const columns = [
  {
    className: "lg:gap-[49px]",
    notes: [
      { n: "01", text: "post when they remember, and know their feed deserves better" },
      { n: "04", text: "have beautiful products, but photos that don't show it" },
    ],
  },
  {
    className: "lg:mt-[53px] lg:gap-[13px]",
    notes: [
      { n: "02", text: "are tired of guessing what to post next" },
      { n: "05", text: "know Instagram matters but don't have the hours to run it" },
    ],
  },
  {
    className: "lg:mt-1 lg:gap-[55px]",
    notes: [
      { n: "03", text: "want a feed that feels like their brand, not a template" },
      { n: "06", text: "want someone who learns their business before planning content" },
    ],
  },
];

const SoundLikeYou = () => {
  return (
    <section
      aria-labelledby="sound-heading"
      className="border-t border-black bg-white px-6 py-24 text-dark lg:py-section"
    >
      <div className="mx-auto max-w-[1041px]">
        <Reveal>
          <h2
            id="sound-heading"
            className="max-w-[460px] type-h2"
          >
            You don&apos;t need to be &ldquo;good at Instagram.&rdquo;
          </h2>
          <p className="mt-10 text-center type-tagline lg:mt-6">
            Muse Method is for business owners who&hellip;
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:mt-[90px] lg:grid-cols-3 lg:items-start lg:gap-x-[26px]">
          {columns.map((column, c) => (
            <ul key={c} className={`flex flex-col gap-6 ${column.className}`}>
              {column.notes.map((note, n) => (
                <Reveal
                  as="li"
                  key={note.text}
                  delay={(c + n * 3) * 80}
                  className="relative bg-deep px-9 pt-8 pb-10 text-light"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[10px] border border-gold/60"
                  />
                  <span
                    aria-hidden="true"
                    className="relative block type-tagline leading-none text-gold"
                  >
                    {note.n}
                  </span>
                  <p className="relative mt-6 type-lead">
                    {note.text}
                  </p>
                </Reveal>
              ))}
            </ul>
          ))}
        </div>

        <p className="mt-10 text-right type-tagline leading-none text-deep lg:mt-8 lg:mr-[20px]">
          sound like you?
        </p>

        <Reveal className="mt-16 text-center lg:mt-[60px]">
          <p className="type-label">
            (and most importantly)
          </p>
          <p className="mx-auto mt-6 max-w-[820px] type-h2">
            You&apos;re ready to give your Instagram the care your{" "}
            <em className="italic">business deserves</em>.
          </p>
          <Button href="/booking" className="mt-10">
            Start your brand&apos;s next chapter
          </Button>
        </Reveal>
      </div>
    </section>
  );
};

export default SoundLikeYou;
