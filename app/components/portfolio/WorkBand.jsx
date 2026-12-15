// A slim band of words drifting left, as on Just Psalm's portfolio (measured
// at 1366px): 50px tall, 36px hairline serif in one line, phrases joined by
// middle dots, on a bright accent colour (their lime is our gold).
// Decorative, so screen readers skip it. Draft copy.

const PHRASES = ["Selected work", "Strategy with soul", "Content with intention"];
const REPEATS = 3;

const WorkBand = () => {
  const half = Array.from({ length: REPEATS }).flatMap(() => PHRASES);
  return (
    <div aria-hidden="true" className="overflow-hidden bg-gold text-dark">
      <div className="flex w-max animate-[marquee_60s_linear_infinite] motion-reduce:animate-none">
        {[0, 1].map((copy) => (
          <p
            key={copy}
            className="flex h-[50px] shrink-0 items-center whitespace-nowrap font-hairline text-[30px] font-extralight leading-none lg:text-[36px]"
          >
            {half.map((phrase, i) => (
              <span key={i} className="pr-[0.4em]">
                {phrase} <span className="pl-[0.15em]">·</span>
              </span>
            ))}
          </p>
        ))}
      </div>
    </div>
  );
};

export default WorkBand;
