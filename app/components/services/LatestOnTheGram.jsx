import Script from "next/script";

// "Latest On The Gram": the centred title from The Frosted Touch's layout,
// then Muse Method's live Instagram feed from Elfsight (its look, columns
// and post count are set in the Elfsight dashboard, not here). The feed
// loads lazily, after the rest of the page, and carries its own Follow
// button. Used on the portfolio and booking pages.

const LatestOnTheGram = () => {
  return (
    <section
      aria-labelledby="gram-heading"
      className="border-y border-black bg-white px-6 section-y text-dark"
    >
      <h2 id="gram-heading" className="text-center type-h2">
        Latest On The Gram
      </h2>

      <div className="mx-auto mt-12 max-w-[1081px]">
        <Script src="https://elfsightcdn.com/platform.js" strategy="lazyOnload" />
        <div
          className="elfsight-app-91068018-a834-41c1-a22c-0a6752aaeb21"
          data-elfsight-app-lazy=""
        />
      </div>
    </section>
  );
};

export default LatestOnTheGram;
