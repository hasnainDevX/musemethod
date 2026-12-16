import Image from "next/image";
import Button from "../Button";

// Call to action laid out like The Frosted Touch's portfolio band (measured
// at 1366px): a full-width photo 505px tall, and centred on it, 103px from
// the top, an 857px white box with a 1px rule: a two-line 40px serif
// heading, a 17px line and an outlined button. The photo is Amija at her
// laptop, cropped to her hand on the keys, since this band is about the
// first conversation. Draft copy.

const WorkCta = () => {
  return (
    <section
      aria-labelledby="work-cta-heading"
      className="relative isolate px-6 section-y text-center text-dark"
    >
      <Image
        src="/videos/amija-typing-closeup-poster.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover object-[50%_66%]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/15" />

      <div className="mx-auto max-w-[760px] border border-dark/60 bg-white panel-pad">
        <h2
          id="work-cta-heading"
          className="mx-auto max-w-[600px] type-h2"
        >
          Every brand here started with one honest conversation.
        </h2>
        <p className="mx-auto mt-7 max-w-[420px] type-body">
          If you&apos;re ready for content that looks and sounds like you,
          we&apos;d love to hear your story.
        </p>
        <Button href="/booking" className="mt-10">
          Tell us your brand&apos;s story
        </Button>
      </div>
    </section>
  );
};

export default WorkCta;
