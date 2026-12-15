import Image from "next/image";
import Button from "../Button";

// Closing call to action, laid out like The Frosted Touch's (measured at
// 1366px): a photo band with a white 857px box centred on it, a two-line
// 40px serif title, one short line and a button.

const ServicesCta = () => {
  return (
    <section
      aria-labelledby="services-cta-heading"
      className="relative isolate border-t border-dark px-6 py-20 text-center text-dark lg:py-[103px]"
    >
      <Image
        src="/videos/amija-workspace-walk-poster.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div className="mx-auto max-w-[857px] bg-white px-6 pt-12 pb-14 lg:px-[110px]">
        <h2
          id="services-cta-heading"
          className="font-display text-[32px] font-normal leading-[1.05] tracking-[-0.03em] lg:text-[40px]"
        >
          Ready To Be Seen For What Your Brand Offers?
        </h2>
        <p className="mx-auto mt-5 max-w-[346px] font-body text-[16px] leading-[1.45] lg:text-[17px]">
          Start with a free discovery call, and we will find the package that
          fits your brand.
        </p>
        <Button href="/#inquire" className="mt-8 min-w-[200px]">
          Begin your brand&apos;s story
        </Button>
      </div>
    </section>
  );
};

export default ServicesCta;
