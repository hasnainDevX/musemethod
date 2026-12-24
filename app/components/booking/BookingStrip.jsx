// A thin oxblood strip of small caps under the hero, like the one on Lashed
// by Tash's booking page. The track holds two identical halves and slides
// by exactly one half (see @keyframes marquee); only the first is read out.

const ITEMS = [
  "Muse Method Agency",
  "Social media management",
  "Content creation",
  "For beauty, fashion & lifestyle brands",
];

const Half = ({ hidden }) => (
  <span aria-hidden={hidden || undefined} className="flex shrink-0">
    {[0, 1, 2].map((repeat) =>
      ITEMS.map((item) => (
        <span
          key={`${repeat}-${item}`}
          aria-hidden={repeat > 0 || undefined}
          className="flex items-center whitespace-nowrap"
        >
          <span className="px-6">{item}</span>
          <span aria-hidden="true" className="h-px w-6 bg-gold" />
        </span>
      )),
    )}
  </span>
);

const BookingStrip = () => {
  return (
    <div className="overflow-hidden bg-deep py-4 text-white">
      <div className="flex w-max animate-[marquee_70s_linear_infinite] type-label motion-reduce:animate-none">
        <Half />
        <Half hidden />
      </div>
    </div>
  );
};

export default BookingStrip;
