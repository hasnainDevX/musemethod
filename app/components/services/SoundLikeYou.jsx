import Button from "../Button";
import Reveal from "../Reveal";

// "Sound like you?", laid out like Just Psalm Agency's sticky-note section
// (measured at 1366px, in a 1041px frame): a 40px hairline-serif heading on
// the left, an italic line centred under it, then six notes in three
// staggered columns, each turned 1 to 3 degrees, with a thin border, an
// italic ">>" and a 24px line. Their pastels are swapped for tints of the
// brand colours. An italic aside, a small caption and a centred closing
// line finish it. Draft copy, for the final copy pass.

const columns = [
  {
    className: "lg:gap-[49px]",
    notes: [
      { text: "post when they remember, and know their feed deserves better", tone: "bg-light", turn: "rotate-1" },
      { text: "have beautiful products, but photos that don't show it", tone: "bg-[color-mix(in_srgb,var(--color-deep)_12%,white)]", turn: "-rotate-3" },
    ],
  },
  {
    className: "lg:mt-[53px] lg:gap-[13px]",
    notes: [
      { text: "are tired of guessing what to post next", tone: "bg-[color-mix(in_srgb,var(--color-gold)_22%,white)]", turn: "-rotate-2" },
      { text: "know Instagram matters but don't have the hours to run it", tone: "bg-[color-mix(in_srgb,var(--color-gold)_12%,white)]", turn: "rotate-2" },
    ],
  },
  {
    className: "lg:mt-1 lg:gap-[55px]",
    notes: [
      { text: "want a feed that feels like their brand, not a template", tone: "bg-[color-mix(in_srgb,var(--color-dark-muted)_18%,white)]", turn: "-rotate-1" },
      { text: "want someone who learns their business before planning content", tone: "bg-[color-mix(in_srgb,var(--color-light-muted)_50%,white)]", turn: "rotate-2" },
    ],
  },
];

const SoundLikeYou = () => {
  return (
    <section
      aria-labelledby="sound-heading"
      className="bg-white px-6 py-24 text-dark lg:py-section"
    >
      <div className="mx-auto max-w-[1041px]">
        <Reveal>
          <h2
            id="sound-heading"
            className="max-w-[384px] font-hairline text-[36px] font-extralight leading-[1.1] tracking-[0.02em] lg:text-[40px]"
          >
            You don&apos;t need to be &ldquo;good at Instagram.&rdquo;
          </h2>
          <p className="mt-10 text-center font-hairline text-[26px] font-light italic leading-[0.9] lg:mt-6 lg:text-[32px]">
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
                  className={`border border-dark/80 px-[26px] pt-[22px] pb-[30px] ${note.tone} ${note.turn}`}
                >
                  <span aria-hidden="true" className="font-body text-[17px] font-medium leading-none tracking-[-0.04em] text-deep">
                    &gt;&gt;
                  </span>
                  <p className="mt-3 font-hairline text-[22px] font-light leading-[1.1] lg:text-[24px]">
                    {note.text}
                  </p>
                </Reveal>
              ))}
            </ul>
          ))}
        </div>

        <p className="mt-10 text-right font-display text-[24px] font-normal italic leading-none text-deep lg:mt-8 lg:mr-[20px] lg:text-[28px]">
          sound like you?
        </p>

        <Reveal className="mt-16 text-center lg:mt-[60px]">
          <p className="font-body text-[15px] font-normal leading-none lg:text-[17px]">
            (and most importantly)
          </p>
          <p className="mx-auto mt-6 max-w-[701px] font-hairline text-[32px] font-extralight leading-[1.1] tracking-[0.02em] lg:text-[40px]">
            You&apos;re ready to give your Instagram the care your{" "}
            <em className="italic">business deserves</em>.
          </p>
          <Button href="/#inquire" className="mt-10">
            Start your brand&apos;s next chapter
          </Button>
        </Reveal>
      </div>
    </section>
  );
};

export default SoundLikeYou;
