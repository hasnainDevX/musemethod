import Button from "./Button";

// Closing call to action, laid out like Maegency's (measured at 1366px): a
// 554px full-bleed band with a darkened background (a behind-the-scenes clip
// here instead of their photo), a small uppercase question, a giant hairline
// marquee and a cream button.

const EMAIL = "mailto:musemethod.manager@gmail.com?subject=Discovery%20call";
const PHRASE = "Book a free discovery call with Muse Method";

// Each half of the track holds the phrase twice so it stays wider than the
// screen; the track slides left by exactly one half (see @keyframes marquee).
const MarqueeHalf = ({ hidden }) => (
  <span aria-hidden={hidden || undefined} className="flex shrink-0">
    {[0, 1].map((n) => (
      <span key={n} className="whitespace-nowrap pr-[0.5em]">
        {PHRASE} &nbsp;-
      </span>
    ))}
  </span>
);

const ClosingCta = () => {
  return (
    <section
      id="inquire"
      aria-labelledby="cta-heading"
      className="relative isolate flex scroll-mt-20 flex-col items-center overflow-hidden py-32 text-light section-shadow md:py-44"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <video
          src="/videos/bts-courtyard-shoot.mp4"
          poster="/videos/bts-courtyard-shoot-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
      </div>

      <p className="px-6 text-center font-body text-[12px] font-medium uppercase leading-[1.5] tracking-[0.14em]">
        Ready for your social media to match your brand?
      </p>

      <h2 id="cta-heading" className="sr-only">
        {PHRASE}
      </h2>
      <div aria-hidden="true" className="mt-5 w-full overflow-hidden">
        <div className="flex w-max animate-[marquee_60s_linear_infinite] font-hairline text-[44px] font-extralight uppercase leading-[1.4] motion-reduce:animate-none md:text-[5.56vw]">
          <MarqueeHalf />
          <MarqueeHalf hidden />
        </div>
      </div>

      <Button href={EMAIL} tone="dark" className="mt-16 h-[52px] w-[300px]">
        Start your story with us
      </Button>
    </section>
  );
};

export default ClosingCta;
