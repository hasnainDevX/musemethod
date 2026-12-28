import InstagramFeed from "./InstagramFeed";

// "Latest On The Gram": the centred title from The Frosted Touch's layout,
// then Muse Method's live Instagram feed from Elfsight (its look, columns
// and post count are set in the Elfsight dashboard, not here). The feed
// loads only when it is near the screen (InstagramFeed.jsx) and carries its own Follow
// button. Used on the Work and booking pages. Widget from the
// Elfsight account Muhammad set up (23 Dec 2026).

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
        <InstagramFeed />
      </div>
    </section>
  );
};

export default LatestOnTheGram;
