import Image from "next/image";
import Button from "../Button";
import Reveal from "../Reveal";
import portrait from "../../assets/team/amija-portrait.jpg";

// About page opening, laid out like Occasions by Nicole's "The Planner Behind
// the EXPERIENCE" (measured at 1366px): on an off-white band, an 85px
// two-line heading centred 90px from the top, its last word in capitals;
// three 356x469 frames 20px apart, the middle one a clip, rising under the
// heading's second line by 39px; then a 15px capitals line and a solid
// oxblood button. Draft copy, for the final copy pass.

const AboutIntro = () => {
  return (
    <section
      aria-labelledby="about-intro-heading"
      className="bg-[color-mix(in_srgb,var(--color-light)_45%,white)] px-5 pt-16 pb-20 text-center text-dark lg:px-0 lg:pt-[90px] lg:pb-[88px]"
    >
      <h1
        id="about-intro-heading"
        className="relative z-10 font-hairline text-[44px] font-extralight leading-[1.2] tracking-[0.01em] sm:text-[64px] lg:text-[85px]"
      >
        The Strategist Behind
        <br />
        the CONTENT
      </h1>

      <div className="mx-auto -mt-[20px] grid max-w-[1108px] grid-cols-3 gap-2 sm:gap-4 lg:-mt-[39px] lg:gap-5">
        <div className="relative aspect-[356/469] overflow-hidden bg-dark">
          <Image
            src="/videos/amija-typing-closeup-poster.jpg"
            alt="Amija's hands on her laptop keyboard"
            fill
            priority
            sizes="(min-width: 1024px) 356px, 33vw"
            className="object-cover"
          />
        </div>
        <div className="relative aspect-[356/469] overflow-hidden bg-dark">
          <video
            src="/videos/card-amija-logo-laptop.mp4"
            poster="/videos/amija-logo-laptop-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Amija holding a laptop showing the Muse Method logo"
            className="absolute inset-0 size-full object-cover"
          />
        </div>
        <div className="relative aspect-[356/469] overflow-hidden bg-dark">
          <Image
            src={portrait}
            alt="Amija Wento, founder of Muse Method"
            fill
            priority
            sizes="(min-width: 1024px) 356px, 33vw"
            className="object-cover object-top"
          />
        </div>
      </div>

      <Reveal>
        <p className="mx-auto mt-9 max-w-[24rem] font-body text-[14px] font-normal uppercase leading-[1.45] tracking-[0.02em] lg:mt-[38px] lg:max-w-[390px] lg:text-[15px]">
          Creating content that feels intentional, consistent and true to
          your brand
        </p>
        <Button href="/#inquire" tone="fill" className="mt-8 min-w-[162px] py-[15px]">
          Begin your story with me
        </Button>
      </Reveal>
    </section>
  );
};

export default AboutIntro;
