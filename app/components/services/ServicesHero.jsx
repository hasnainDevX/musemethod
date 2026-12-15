import Button from "../Button";
import RotatingWord from "../RotatingWord";
import SiteNav from "../SiteNav";

// Services page hero, laid out like The Frosted Touch's services landing
// (measured at 1366x768): full-screen photo, a centred two-line white
// headline whose last word changes, a short line under it and one button.
// The nav is the shared SiteNav, the same as the homepage's.

const ServicesHero = () => {
  return (
    <section
      aria-labelledby="services-page-heading"
      className="relative isolate flex h-[calc(100svh-36px)] min-h-[600px] w-full flex-col overflow-hidden bg-black text-light"
    >
      <video
        src="/videos/amija-logo-laptop.mp4"
        poster="/videos/amija-logo-laptop-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        className="absolute inset-0 -z-10 size-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/45" />

      <SiteNav />

      <div className="flex flex-1 flex-col items-center justify-center px-6 pb-24 text-center">
        <h1
          id="services-page-heading"
          className="font-display text-[38px] font-normal leading-[1.08] tracking-[-0.03em] md:text-[4.1vw] md:leading-[1.02] xl:text-[60px]"
        >
          For The Brands Ready To Grow{" "}
          <br className="hidden md:block" />
          Their Instagram With{" "}
          <RotatingWord words={["Strategy", "Intention", "Confidence"]} />
        </h1>
        <p className="mt-6 max-w-[536px] font-body text-[17px] font-normal leading-[1.5] md:text-[20px] md:leading-[1.4]">
          Strategy-first social media for beauty, fashion and lifestyle brands,
          so your feed communicates what your brand offers while you run the
          business.
        </p>
        <Button href="/#inquire" className="mt-8 min-w-[200px]">
          Tell us where you&apos;re headed
        </Button>
      </div>
    </section>
  );
};

export default ServicesHero;
