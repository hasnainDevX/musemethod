import Button from "../Button";
import Reveal from "../Reveal";
import TypedLines from "./TypedLines";

// "What we bring", laid out like Just Psalm Agency's list under their
// package row (measured at 1366px): a small caps label, then four centred
// lines in an 80px hairline serif (Newsreader at weight 200, the same face
// as theirs), each with one word in italic, typed in one after another.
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
      className="bg-light px-6 pt-20 pb-24 text-center text-dark lg:pt-[90px] lg:pb-[150px]"
    >
      <h2
        id="bring-heading"
        className="font-body text-[13px] font-medium uppercase leading-none tracking-[0.14em] lg:text-[15px]"
      >
        What we bring to your brand
      </h2>

      <TypedLines
        lines={lines}
        className="mt-10 font-hairline text-[34px] font-extralight leading-[1.3] tracking-[0.02em] sm:text-[52px] lg:mt-[50px] lg:text-[80px]"
      />

      <Reveal className="mt-14 lg:mt-16">
        <Button href="/#inquire">Let&apos;s tell your story</Button>
      </Reveal>
    </section>
  );
};

export default WhatWeBring;
