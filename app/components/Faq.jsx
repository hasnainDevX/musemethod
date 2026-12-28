import Reveal from "./Reveal";
import Button from "./Button";
import FaqItem from "./FaqItem";
import { faqs } from "../lib/faqs";

// FAQ, laid out like Soul Coast Creative's (measured at 1366px): centred
// heading, one column of questions, a thin plus on the right and a rule
// under each. Answers slide open (see FaqItem). Answers come from Muse
// Method's service guides.

const Faq = () => {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative isolate scroll-mt-20 overflow-hidden bg-deep px-6 section-y text-white"
    >
      <Reveal>
        <h2
          id="faq-heading"
          className="text-center type-h2"
        >
          <span className="uppercase">Frequently asked</span>{" "}
          Questions
        </h2>
      </Reveal>

      <div className="mx-auto mt-14 max-w-[960px] md:mt-20">
        {faqs.map((item) => (
          <FaqItem key={item.q} question={item.q} answer={item.a} />
        ))}
      </div>

      <div className="mt-14 text-center md:mt-16">
        <Button href="/booking" tone="dark">Let&apos;s talk it through</Button>
      </div>
    </section>
  );
};

export default Faq;
