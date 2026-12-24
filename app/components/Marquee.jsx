const categories = [
  "Beauty Brands",
  "Fashion Designers",
  "Lifestyle Brands",
  "Models",
  "Store Owners",
  "Content Creators",
];

// How many times the list repeats inside each half of the track. One list is
// ~1150px wide, so 3 repeats (~3450px) stay wider than even ultra-wide screens
// and the strip never runs out before the loop restarts.
const REPEATS = 3;

// Strip of outlined cream boxes running over the bottom of the hero photo,
// one box per client type.
const Marquee = () => {
  // The track holds two identical halves and slides left by exactly one half
  // (see @keyframes marquee), so the end joins the start with no jump.
  // Only the very first list is read by screen readers.
  const renderHalf = (half) =>
    Array.from({ length: REPEATS }).flatMap((_, repeat) =>
      categories.map((item) => {
        const hidden = half > 0 || repeat > 0;
        return (
          <span
            key={`${half}-${repeat}-${item}`}
            aria-hidden={hidden || undefined}
            className="flex items-center whitespace-nowrap"
          >
            <span className="border border-black bg-white px-8 py-1.5 font-display text-lg font-bold text-black">
              {item}
            </span>
          </span>
        );
      })
    );

  return (
    <div className="overflow-hidden pt-2">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {renderHalf(0)}
        {renderHalf(1)}
      </div>
    </div>
  );
};

export default Marquee;
