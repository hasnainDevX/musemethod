import Image from "next/image";
import Button from "../Button";
import creatorKit from "../../assets/work/creator-kit-flatlay.jpg";
import amber from "../../assets/work/amber-flatlay.jpg";

// Featured case study, laid out like Just Psalm's "(FEATURED – 01)" (measured
// at 1366px): a 1041x523 photo, and over it a cream 884x420 card set 36px in
// from the photo's left and 52px down, so more photo shows on the right. In
// the card, a 257x338 photo and a text column: a small caps row (number left,
// service right) over a hairline, a large hairline-serif name, an italic
// line, a paragraph, then an outlined button beside an italic result.
//
// PLACEHOLDERS: no client case studies yet. Replace the [bracketed] text and
// photos with a real client project (name, what we did, one real result)
// before launch. Never invent results here.

const INSTAGRAM = "https://www.instagram.com/musemethod.agency/";

const ArrowRight = () => (
  <svg aria-hidden="true" viewBox="0 0 14 10" fill="none" stroke="currentColor" strokeWidth="1.1" className="h-[9px] w-[13px]">
    <path d="M0 5h13M9 1l4 4-4 4" />
  </svg>
);

const FeaturedCase = () => {
  return (
    <section
      aria-labelledby="featured-heading"
      className="bg-light px-5 pt-16 pb-20 text-dark lg:px-6 lg:pt-[107px] lg:pb-[110px]"
    >
      <div className="relative mx-auto max-w-[1041px]">
        <div className="relative aspect-[4/3] overflow-hidden bg-dark sm:aspect-[1041/523]">
          <Image
            src={creatorKit}
            alt=""
            fill
            sizes="(min-width: 1041px) 1041px, 100vw"
            className="object-cover"
          />
        </div>

        <article className="relative mx-3 -mt-16 flex flex-col gap-7 bg-light px-6 pt-7 pb-8 sm:mx-8 md:flex-row md:gap-[52px] lg:absolute lg:top-[52px] lg:left-[36px] lg:mx-0 lg:mt-0 lg:min-h-[420px] lg:w-[84.9%] lg:pt-[38px] lg:pr-[42px] lg:pb-[38px] lg:pl-[40px]">
          <div className="relative aspect-[257/338] w-full shrink-0 overflow-hidden bg-dark md:w-[200px] lg:w-[257px]">
            <Image
              src={amber}
              alt="[Client photo] Sunscreen, lip balm and an amber flower bracelet on a white table"
              fill
              sizes="(min-width: 1024px) 257px, (min-width: 768px) 200px, 90vw"
              className="object-cover"
            />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-4 border-b border-dark pb-[10px] font-body text-[11px] font-normal uppercase leading-[1.4] tracking-[0.1em] lg:text-[12px]">
              <span>(Featured – 01)</span>
              <span className="text-right">Content shoot + strategy</span>
            </div>

            <h2
              id="featured-heading"
              className="mt-5 font-hairline text-[44px] font-extralight leading-[1.05] tracking-[0.01em] lg:text-[56px]"
            >
              [Client name]
            </h2>
            <p className="mt-3 max-w-[419px] font-hairline text-[21px] font-light italic leading-[1.45] lg:text-[24px]">
              [One line on who the brand is and what they needed.]
            </p>
            <p className="mt-3 font-body text-[15px] font-light leading-[1.5] lg:text-[17px]">
              [What we made together and why, in two or three lines: the shoot,
              the content and the guidance that came with it.]
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
                See the story unfold
                <ArrowRight />
              </Button>
              <p className="font-hairline text-[19px] font-light italic leading-[1.4]">
                [One real result, e.g. one reel · 2,600 views]
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};

export default FeaturedCase;
