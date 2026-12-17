import Image from "next/image";
import Button from "../Button";
import Reveal from "../Reveal";
import TextMarquee from "../TextMarquee";
import laptop from "../../assets/team/amija-laptop.jpg";

// "Hi, I'm Amija", from Aligned Operations Co.'s "Hi, I'm Ell": a photo
// on the left, the words, a second photo on the right. Spaced like the
// portfolio's client spotlight, the calmest section on the site: a 460px
// column with one heading, small photos that float well clear of the words
// (150px+ at 1366px), the left one level with the title and the right one
// low, so the eye runs corner to corner. On desktop "Get to know me"
// drifts behind the left photo, which sits in from the edge so the words show
// on both sides of it (LNC Studio's about line, TextMarquee), and the text
// starts below it. The right photo shows from 1280px; below 1024px both
// photos sit side by side, staggered, above the words.
// Draft copy, for the copy pass.

const points = [
  "A clear strategy before a single post goes out",
  "Content planned around your brand, your products and your people",
  "A partner who looks after your social media while you run your business",
];

const MeetAmija = () => {
  return (
    <section
      aria-labelledby="meet-amija-heading"
      className="relative isolate overflow-hidden bg-deep px-6 section-y text-light lg:grid lg:grid-cols-[30vw_1fr] lg:items-start lg:px-0 xl:grid-cols-[30vw_1fr_15vw] xl:pr-[4.5vw]"
    >
      {/* Desktop: "Get to know me" drifting behind the photo (LNC Studio) */}
      <TextMarquee
        text="Get to know me"
        className="absolute inset-x-0 top-[calc(var(--spacing-section)+72px)] hidden font-display text-[5.4vw] uppercase leading-none lg:block"
      />

      {/* Desktop: the photo in from the left edge, over the moving words */}
      <div className="relative z-10 ml-[8vw] hidden aspect-[3/4] max-w-[340px] overflow-hidden bg-dark lg:block">
        <Image
          src={laptop}
          alt="Amija Wento in a white tee, holding her laptop"
          fill
          sizes="(min-width: 1024px) 22vw, 0px"
          className="object-cover object-top"
        />
      </div>

      {/* Phone and tablet: both photos, side by side and staggered */}
      <div className="mx-auto grid max-w-[480px] grid-cols-[1.35fr_1fr] items-start gap-4 lg:hidden">
        <div className="relative aspect-[412/600] overflow-hidden bg-dark">
          <Image
            src={laptop}
            alt=""
            fill
            sizes="60vw"
            className="object-cover object-[50%_20%]"
          />
        </div>
        <div className="relative mt-16 aspect-[306/458] overflow-hidden bg-dark">
          <Image
            src="/videos/bts-courtyard-shoot-poster.jpg"
            alt=""
            fill
            sizes="40vw"
            className="object-cover"
          />
        </div>
      </div>

      <Reveal className="mx-auto mt-14 max-w-[460px] lg:mt-0 lg:w-full lg:max-w-[520px] lg:px-10 lg:pt-[190px]">
        <h2 id="meet-amija-heading" className="type-h2">
          Hi, I&rsquo;m <em className="italic">Amija.</em>
        </h2>
        <p className="mt-5 type-label text-light-muted">
          Founder &middot; Social media strategist
        </p>

        <div className="mt-10 space-y-5 type-body text-light-muted">
          <p>
            I don&rsquo;t believe your brand needs to post more. I believe it
            needs to post with intention.
          </p>
          <p>
            Social media is how people remember your brand, grow curious about
            what you offer and decide to buy. My work is making sure your feed
            does that for you, every week.
          </p>
        </div>

        <ul className="mt-10 space-y-3">
          {points.map((point) => (
            <li key={point} className="flex items-baseline gap-4 type-body font-normal text-light">
              <span aria-hidden="true" className="h-px w-8 shrink-0 translate-y-[-0.3em] bg-gold" />
              {point}
            </li>
          ))}
        </ul>

        <Button href="/booking" tone="dark" className="mt-12">
          Let&apos;s write your brand&apos;s story
          <span aria-hidden="true">→</span>
        </Button>
      </Reveal>

      {/* Desktop from 1280px: the smaller photo, low on the right */}
      <div className="relative hidden aspect-[3/4] max-w-[230px] self-end overflow-hidden bg-dark xl:block">
        <Image
          src="/videos/bts-courtyard-shoot-poster.jpg"
          alt="Amija filming a model in a sunny courtyard on shoot day"
          fill
          sizes="(min-width: 1280px) 15vw, 0px"
          className="object-cover"
        />
      </div>
    </section>
  );
};

export default MeetAmija;
