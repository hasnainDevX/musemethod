import Script from "next/script";

// "Latest On The Gram": the centred title from The Frosted Touch's layout,
// then Muse Method's live Instagram feed from Elfsight (its look, columns
// and post count are set in the Elfsight dashboard, not here). The feed
// loads lazily, after the rest of the page, and carries its own Follow
// button. Used on the portfolio and booking pages. Widget from the
// Elfsight account Muhammad set up (23 Dec 2026); its script loads through
// next/script, so the page never loads it twice.

const LatestOnTheGram = () => {
  return (
    <section
      aria-labelledby="gram-heading"
      className="border-y border-black bg-white px-6 section-y text-black"
    >
      <h2 id="gram-heading" className="text-center type-h2">
        Latest On The Gram
      </h2>

      <div className="mx-auto mt-12 max-w-[1081px]">
        <Script src="https://elfsightcdn.com/platform.js" strategy="lazyOnload" />
        <div
          className="elfsight-app-55007c4f-6e67-4e86-b3c7-734e9d055faf"
          data-elfsight-app-lazy=""
        />
      </div>
    </section>
  );
};

export default LatestOnTheGram;
