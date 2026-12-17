// A line of large display type drifting slowly sideways behind a photo,
// from LNC Studio's "Get to know me": the photo sits above it, so the words
// slide behind the picture and carry on beside it. Two identical halves;
// the track slides left by exactly one half (see @keyframes marquee), so it
// loops with no jump. Decorative only: the section keeps its real heading.
// Set the size, colour and position through className; with reduced motion
// the line holds still.

const TextMarquee = ({ text, className = "", seconds = 90 }) => (
  <div aria-hidden="true" className={`pointer-events-none select-none overflow-hidden whitespace-nowrap ${className}`}>
    <div
      className="flex w-max animate-[marquee_90s_linear_infinite] motion-reduce:animate-none"
      style={{ animationDuration: `${seconds}s` }}
    >
      {[0, 1].map((half) => (
        <span key={half} className="flex shrink-0">
          {Array.from({ length: 5 }, (_, i) => (
            <span key={i} className="pr-[0.9em]">
              {text}
            </span>
          ))}
        </span>
      ))}
    </div>
  </div>
);

export default TextMarquee;
