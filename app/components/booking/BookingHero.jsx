import Button from "../Button";
import SiteNav from "../SiteNav";

// Booking page hero, laid out like Lashed by Tash's booking page (measured
// at 1366x768): a full-screen photo under a dark wash, a small "Book" label,
// a caps headline with a small italic phrase in the middle, one caps line,
// one button, and a ring of words turning slowly in the bottom-right corner.
// Dressed in the brand: Bodoni and Montserrat, the dark brown wash, gold
// hairlines around the label, the shared Button and a cream ring.

const RING = "Muse Method Agency · Book a free discovery call · ";

const BookingHero = () => {
  return (
    <section
      aria-labelledby="booking-heading"
      className="relative isolate flex h-[calc(100svh-36px)] min-h-[600px] w-full flex-col overflow-hidden bg-dark text-light"
    >
      <video
        src="/videos/card-amija-typing-closeup.mp4"
        poster="/videos/amija-typing-closeup-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        className="absolute inset-0 -z-10 size-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-dark/55" />

      <SiteNav />

      <div className="flex flex-1 flex-col items-center justify-center px-6 pb-24 text-center">
        <p className="flex items-center gap-4 type-label">
          <span aria-hidden="true" className="h-px w-8 bg-gold" />
          Book
          <span aria-hidden="true" className="h-px w-8 bg-gold" />
        </p>
        <h1
          id="booking-heading"
          className="mt-6 font-display text-[44px] font-normal uppercase leading-none tracking-[0.02em] md:text-[56px] xl:text-[64px]"
        >
          Let&rsquo;s{" "}
          <em className="text-[0.55em] normal-case italic tracking-normal">
            get you
          </em>{" "}
          seen
        </h1>
        <p className="mt-7 type-label">
          Book a free discovery call for your brand
        </p>
        <Button href="#booking-form" tone="dark" className="mt-9 min-w-[220px]">
          Begin your brand&apos;s story
        </Button>
      </div>

      {/* The turning ring of words (decoration, so hidden from readers) */}
      <div
        aria-hidden="true"
        className="absolute right-[4vw] bottom-[7vh] hidden size-[140px] md:block"
      >
        <svg
          viewBox="0 0 200 200"
          className="size-full animate-[badge-spin_32s_linear_infinite] motion-reduce:animate-none"
        >
          <defs>
            <path
              id="booking-ring"
              d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"
            />
          </defs>
          <text className="fill-light font-body text-[12px] font-medium uppercase">
            <textPath href="#booking-ring" textLength="486" lengthAdjust="spacing">
              {RING}
            </textPath>
          </text>
        </svg>
        <span className="absolute inset-[46px] rounded-full border border-gold/70" />
      </div>
    </section>
  );
};

export default BookingHero;
