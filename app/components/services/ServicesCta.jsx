import Image from "next/image";
import Button from "../Button";

// Closing call to action, laid out like The Frosted Touch's (measured at
// 1366px): a photo band with a white 857px box centred on it, a two-line
// 40px serif title, one short line and a button.

const ServicesCta = () => {
  return (
    <section
      aria-labelledby="services-cta-heading"
      className="relative isolate border-t border-black px-6 section-y text-center text-black"
    >
      <Image
        src="/videos/amija-workspace-walk-poster.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div className="mx-auto max-w-[760px] border border-dark/60 bg-white panel-pad">
        <h2
          id="services-cta-heading"
          className="mx-auto max-w-[520px] type-h2"
        >
          Ready to be seen for what your brand offers?
        </h2>
        <p className="mx-auto mt-10 max-w-[420px] type-body">
          Start with a free discovery call, and I will help you find the
          package that fits your brand.
        </p>
        <Button href="/booking" className="max-sm:px-6 mt-10 min-w-[200px]">
          Book a free discovery call
        </Button>
      </div>
    </section>
  );
};

export default ServicesCta;
