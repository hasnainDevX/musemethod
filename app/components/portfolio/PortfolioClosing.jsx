import Image from "next/image";
import Button from "../Button";
import amijaLaptop from "../../assets/team/amija-laptop.jpg";

// Closing band laid out like Just Psalm's (measured at 1366px): 522px tall,
// on the left a small two-line caps label, a 70px hairline-serif heading, a
// 20px light paragraph and a cream button; on the right two overlapping
// photos, 308x400 and 291x364, each turned a little and the back one rising
// past the band's top edge. Their rose band is a softened oxblood here, so it
// stands apart from the oxblood footer below. Draft copy.

const PortfolioClosing = () => {
  return (
    <section
      aria-labelledby="closing-heading"
      className="bg-[color-mix(in_srgb,var(--color-deep)_78%,var(--color-light))] px-5 py-20 text-light lg:px-6 lg:py-0"
    >
      <div className="mx-auto grid max-w-[1200px] items-center gap-14 lg:min-h-[522px] lg:grid-cols-[1fr_auto] lg:gap-10 lg:px-[57px]">
        <div className="max-w-[600px]">
          <p className="max-w-[260px] font-body text-[12px] font-medium uppercase leading-[1.35] tracking-[0.1em] lg:text-[13px]">
            Every good story starts with a conversation.
          </p>
          <h2
            id="closing-heading"
            className="mt-4 font-hairline text-[48px] font-extralight leading-[0.9] tracking-[0.02em] lg:text-[70px]"
          >
            Your brand&apos;s story could be next.
          </h2>
          <p className="mt-6 max-w-[428px] font-body text-[16px] font-light leading-[1.4] lg:text-[18px]">
            Whether you know exactly what you need or you&apos;re still finding
            your way, we&apos;ll meet you where you are.
          </p>
          <Button href="/#inquire" tone="dark" className="mt-8">
            Let&apos;s write it together
          </Button>
        </div>

        {/* Two photos of Amija, overlapping and turned */}
        <div className="relative mx-auto h-[400px] w-[320px] sm:h-[440px] sm:w-[400px] lg:mr-[60px] lg:h-[460px] lg:w-[420px]">
          <div className="absolute top-0 right-0 aspect-[291/364] w-[62%] rotate-3 overflow-hidden shadow-[0_18px_30px_rgb(0_0_0_/_0.25)] lg:-top-[30px] lg:w-[291px]">
            <Image
              src="/videos/amija-typing-closeup-poster.jpg"
              alt="Amija's hands typing on her laptop"
              fill
              sizes="(min-width: 1024px) 291px, 62vw"
              className="object-cover"
            />
          </div>
          <div className="absolute bottom-0 left-0 aspect-[308/400] w-[66%] -rotate-2 overflow-hidden shadow-[0_18px_30px_rgb(0_0_0_/_0.3)] lg:w-[308px]">
            <Image
              src={amijaLaptop}
              alt="Amija Wento holding her laptop"
              fill
              sizes="(min-width: 1024px) 308px, 66vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioClosing;
