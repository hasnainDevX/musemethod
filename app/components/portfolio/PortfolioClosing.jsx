import Image from "next/image";
import Link from "next/link";
import creatorKit from "../../assets/work/creator-kit-flatlay.jpg";

// Closing invitation, laid out like Clover Event Design's "The Clover Event
// Design Experience" (measured at 1366px): a 1260 x 620 photo panel with
// 15px rounded corners, 46px in from the page edges, under a dark wash
// (theirs is about a third black), with a two-line 81px serif title in
// capitals centred on it and a 20px spaced-capitals link with an underline
// 40px below. Draft copy.

const PortfolioClosing = () => {
  return (
    <section aria-labelledby="closing-heading" className="bg-light px-3 py-12 lg:px-[46px] lg:py-[46px]">
      <div className="relative mx-auto flex h-[480px] max-w-[1260px] flex-col items-center justify-center overflow-hidden rounded-[15px] bg-dark px-6 text-center text-light lg:h-[620px]">
        <Image
          src={creatorKit}
          alt=""
          fill
          sizes="(min-width: 1352px) 1260px, 100vw"
          className="object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/35" />

        <h2
          id="closing-heading"
          className="relative max-w-[1008px] font-display text-[38px] font-normal uppercase leading-[1.2] md:text-[60px] lg:text-[81px]"
        >
          Your brand&apos;s story could be next
        </h2>
        <Link
          href="/#inquire"
          className="relative mt-10 border-b border-light/80 pb-1 font-body text-[15px] font-normal uppercase tracking-[0.065em] transition-colors duration-300 hover:border-gold hover:text-gold motion-reduce:transition-none lg:text-[20px]"
        >
          Let&apos;s write it together
        </Link>
      </div>
    </section>
  );
};

export default PortfolioClosing;
