import Button from "../Button";
import Reveal from "../Reveal";
import TypedLines from "./TypedLines";

// "What we bring", laid out like Just Psalm Agency's list under their
// package row (measured at 1366px): a small caps label, then four centred
// lines in the brand's display serif (type-display), each with one word in
// italic, typed in one after another.
// Draft copy, for the final copy pass.

const lines = [
  [{ text: "Thoughtful", italic: true }, { text: " Strategy" }],
  [{ text: "Intentional", italic: true }, { text: " Content" }],
  [{ text: "Calm " }, { text: "Management", italic: true }],
  [{ text: "Honest", italic: true }, { text: " Reporting" }],
];

const WhatWeBring = () => {
  return (
    <section
      aria-labelledby="bring-heading"
      className="border-y border-black bg-light px-6 section-y text-center text-dark"
    >
      <h2
        id="bring-heading"
        className="type-label"
      >
        What I bring to your brand
      </h2>

      <TypedLines
        lines={lines}
        className="mt-10 type-display max-sm:text-[34px] lg:mt-[50px]"
      />

      <Reveal className="mt-14 lg:mt-16">
        <Button href="/booking">Let&apos;s tell your story</Button>
      </Reveal>
    </section>
  );
};

export default WhatWeBring;
