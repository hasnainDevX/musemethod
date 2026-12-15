import Image from "next/image";
import Button from "../Button";
import sunglasses from "../../assets/work/sunscreen-sunglasses.jpg";

// Call to action laid out like The Frosted Touch's portfolio band (measured
// at 1366px): a full-width photo 505px tall, and centred on it, 103px from
// the top, an 857px white box with a 1px rule: a two-line 40px serif
// heading, a 17px line and an outlined button. Draft copy.

const WorkCta = () => {
  return (
    <section
      aria-labelledby="work-cta-heading"
      className="relative isolate px-5 py-16 text-center text-dark lg:py-[103px]"
    >
      <Image
        src={sunglasses}
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-dark/15" />

      <div className="mx-auto max-w-[857px] border border-dark/60 bg-white px-6 pt-[39px] pb-[50px] md:px-16">
        <h2
          id="work-cta-heading"
          className="mx-auto max-w-[560px] font-display text-[32px] font-normal leading-[1.15] tracking-[-0.02em] lg:text-[40px]"
        >
          Every brand here started with one honest conversation.
        </h2>
        <p className="mx-auto mt-4 max-w-[360px] font-body text-[15px] font-normal leading-[1.4] lg:text-[17px]">
          If you&apos;re ready for content that looks and sounds like you,
          we&apos;d love to hear your story.
        </p>
        <Button href="/#inquire" className="mt-6">
          Tell us your brand&apos;s story
        </Button>
      </div>
    </section>
  );
};

export default WorkCta;
