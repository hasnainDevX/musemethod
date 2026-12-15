import Button from "../Button";

// Package index under the hero, laid out like Just Psalm Agency's "four ways
// to work together" row (measured at 1366px): a hairline, a small caption on
// the left and an italic aside on the right, then one column per service: a
// 4px colour bar, an italic number with a down arrow, a 28px hairline-serif
// title and an italic "for when" line. Each column jumps to its row below.
// Draft copy, for the final copy pass.

const items = [
  {
    id: "management",
    title: "Social Media Management",
    line: "for when you want it all taken care of",
    bar: "bg-deep",
  },
  {
    id: "content",
    title: "Done-For-You Content",
    line: "for when you need posts ready to go",
    bar: "bg-gold",
  },
  {
    id: "shoots",
    title: "Content Shoots + UGC",
    line: "for when your feed needs fresh photos",
    bar: "bg-dark-muted",
  },
  {
    id: "strategy",
    title: "Content + Brand Strategy",
    line: "for when you need a clear plan",
    bar: "bg-light-muted",
  },
  {
    id: "audits",
    title: "Audits + Consulting Calls",
    line: "for when you want a first step",
    bar: "bg-dark",
  },
];

const ServicesIndex = () => {
  return (
    <section
      aria-labelledby="services-index-heading"
      className="border-b border-dark bg-light px-6 pt-16 pb-20 text-dark lg:pt-[72px] lg:pb-[100px]"
    >
      <div className="mx-auto max-w-[1140px] border-t border-dark pt-5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h2
            id="services-index-heading"
            className="font-body text-[15px] font-normal leading-[1.6] lg:text-[17px]"
          >
            (five ways to work together)
          </h2>
          <p className="font-display text-[26px] font-normal italic leading-none text-deep lg:text-[32px]">
            pick your starting point
          </p>
        </div>

        <ol className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-[60px] lg:grid-cols-5 lg:gap-x-9">
          {items.map((item, i) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="group block">
                <span aria-hidden="true" className={`block h-1 ${item.bar}`} />
                <span className="mt-7 flex items-center justify-between font-hairline text-[20px] font-extralight italic leading-none">
                  <span>0{i + 1}</span>
                  <span
                    aria-hidden="true"
                    className="not-italic transition-transform duration-300 group-hover:translate-y-1 motion-reduce:transition-none"
                  >
                    ↓
                  </span>
                </span>
                <span className="mt-4 block font-hairline text-[28px] font-light leading-[1.05] tracking-[0.02em] underline decoration-transparent decoration-1 underline-offset-4 transition-[text-decoration-color] duration-500 group-hover:decoration-current motion-reduce:transition-none">
                  {item.title}
                </span>
                <span className="mt-2 block font-hairline text-[16px] font-extralight italic leading-[1.6]">
                  {item.line}
                </span>
              </a>
            </li>
          ))}
        </ol>

        <div className="mt-14 text-center lg:mt-16">
          <Button href="/#inquire">Help me find my fit</Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesIndex;
