import Button from "../Button";
import RotatingWord from "../RotatingWord";
import SiteNav from "../SiteNav";
import LazyVideo from "../LazyVideo";

// Services page hero, laid out like The Frosted Touch's services landing
// (measured at 1366x768): full-screen photo, a centred two-line white
// headline whose last word changes, a short line under it and one button.
// The nav is the shared SiteNav, the same as the homepage's.

const ServicesHero = () => {
  return (
    <section
      aria-labelledby="services-page-heading"
      className="relative isolate flex h-[calc(100svh-var(--announce,36px))] min-h-[600px] w-full flex-col overflow-hidden bg-dark text-white"
    >
      <LazyVideo
        src="/videos/amija-logo-laptop.mp4"
        poster="/videos/amija-logo-laptop-poster.jpg"
        sizes="100vw"
        eager
        className="-z-10"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/45" />

      <SiteNav />

      <div className="flex flex-1 flex-col items-center justify-center px-6 pb-24 text-center">
        <h1
          id="services-page-heading"
          className="font-display text-[38px] font-semibold leading-[1.08] tracking-[-0.03em] md:text-[4.1vw] md:leading-[1.02] xl:text-[60px]"
        >
          For The Brands Ready To Grow{" "}
          <br className="hidden md:block" />
          Their Instagram With{" "}
          <RotatingWord words={["Strategy", "Intention", "Confidence"]} />
        </h1>
        <p className="mt-6 max-w-[536px] type-lead">
          Strategy-first social media for beauty, fashion and lifestyle brands,
          so your feed communicates what your brand offers while you run the
          business.
        </p>
        <Button href="/booking" tone="dark" className="mt-8 min-w-[200px]">
          Book a free discovery call
        </Button>
      </div>
    </section>
  );
};

export default ServicesHero;
