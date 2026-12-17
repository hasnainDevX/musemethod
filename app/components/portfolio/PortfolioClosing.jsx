import Image from "next/image";
import Link from "next/link";
import creatorKit from "../../assets/work/creator-kit-flatlay.jpg";
import Parallax from "../Parallax";

// Closing invitation, laid out like Clover Event Design's "The Clover Event
// Design Experience" (measured at 1366px): a 1260 x 620 photo panel with
// square corners (theirs are rounded; ours stay square), 46px in from the page edges, under a dark wash
// (theirs is about a third black), with a two-line 81px serif title in
// capitals centred on it and a 20px spaced-capitals link with an underline
// 40px below. The photo drifts inside the panel as the page scrolls
// (Parallax.jsx). Draft copy.

const PortfolioClosing = () => {
  return (
    <section aria-labelledby="closing-heading" className="bg-white px-4 py-16 lg:px-16 lg:py-24">
      <div className="relative mx-auto flex h-[480px] max-w-[1260px] flex-col items-center justify-center overflow-hidden bg-dark px-6 text-center text-light lg:h-[620px] rounded-3xl isolate">
        <Parallax>
          <Image
            src={creatorKit}
            alt=""
            fill
            sizes="(min-width: 1352px) 1260px, 100vw"
            className="object-cover"
          />
        </Parallax>
        <div aria-hidden="true" className="absolute inset-0 bg-black/35" />

        <h2
          id="closing-heading"
          className="relative max-w-[1008px] type-display uppercase"
        >
          Your brand&apos;s story could be next
        </h2>
        <Link
          href="/booking"
          className="relative mt-10 border-b border-light/80 pb-1 type-label transition-colors duration-300 hover:border-gold hover:text-gold motion-reduce:transition-none lg:text-[20px]"
        >
          Let&apos;s write it together
        </Link>
      </div>
    </section>
  );
};

export default PortfolioClosing;
