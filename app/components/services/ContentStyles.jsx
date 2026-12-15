import Image from "next/image";
import Button from "../Button";
import Reveal from "../Reveal";
import brewBox from "../../assets/work/brew-box-iced-coffee.jpg";
import amber from "../../assets/work/amber-flatlay.jpg";
import bodyLotion from "../../assets/work/body-lotion-flower.jpg";

// Content styles, laid out like Just Psalm Agency's "Different ways to tell a
// good story" (measured at 1366px, in a 1102px frame): a 88px hairline-serif
// heading with a short paragraph to its right and an italic aside under it;
// then numbered styles. 01 has its text on the left and three 209x334 photos
// on the right; 02 has a 257x412 clip with its text beside it; 03 to 05 sit
// in a row of three 257x412 clips with their text underneath. Every number
// is a small italic over its media. Real client photos and Amija's own
// footage only. Draft copy, for the final copy pass.

const Clip = ({ src, poster, label, className = "" }) => (
  <div className={`relative aspect-[257/412] overflow-hidden bg-dark ${className}`}>
    <video
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
      className="absolute inset-0 size-full object-cover"
    />
  </div>
);

const Text = ({ title, line, body, forWho, className = "" }) => (
  <div className={className}>
    <h3 className="font-hairline text-[30px] font-light leading-[0.95] tracking-[0.02em] lg:text-[34px]">
      {title}
    </h3>
    <p className="mt-3 font-hairline text-[19px] font-extralight italic leading-[1.15] lg:text-[20px]">
      {line}
    </p>
    <p className="mt-4 font-body text-[15px] font-normal leading-[1.6]">{body}</p>
    <p className="mt-4 border-t border-dark/40 pt-3 font-body text-[15px] font-normal italic leading-[1.6]">
      {forWho}
    </p>
  </div>
);

const StyleNumber = ({ n, className = "" }) => (
  <p
    aria-hidden="true"
    className={`font-hairline text-[22px] font-extralight italic leading-none ${className}`}
  >
    0{n}
  </p>
);

const row = [
  {
    title: "Behind the Scenes",
    line: "Show the care that goes into the work.",
    body: "Short clips from shoots, prep and packing that let people see how your products come together, so your brand feels human.",
    forWho: "For launches, shoot days and the everyday.",
    src: "/videos/card-bts-courtyard-shoot.mp4",
    poster: "/videos/bts-courtyard-shoot-poster.jpg",
    label: "A content shoot in a sunny courtyard",
  },
  {
    title: "UGC Videos",
    line: "Content that feels like a friend's recommendation.",
    body: "Natural, real-life videos and photos of your products in use, made for your feed and for ads.",
    forWho: "For products people should see in hand.",
    src: "/videos/card-creator-kit-flatlay.mp4",
    poster: "/videos/creator-kit-flatlay-poster.jpg",
    label: "A laptop, phone and camera laid out on grass",
  },
  {
    title: "Studio + Space Tours",
    line: "Make your space feel familiar before they visit.",
    body: "A slow walk through your studio, salon or shop, so new clients know what to expect when they arrive.",
    forWho: "For studios, salons and boutiques.",
    src: "/videos/process-amija-workspace-walk.mp4",
    poster: "/videos/process-amija-workspace-walk.jpg",
    label: "Amija walking through a bright studio",
  },
];

const ContentStyles = () => {
  return (
    <section
      aria-labelledby="styles-heading"
      className="bg-light px-6 py-24 text-dark lg:py-section"
    >
      <div className="mx-auto max-w-[1102px]">
        {/* Heading, paragraph, aside */}
        <div className="lg:grid lg:grid-cols-[554px_1fr_287px] lg:items-start">
          <Reveal>
            <h2
              id="styles-heading"
              className="font-hairline text-[52px] font-extralight leading-[0.95] tracking-[0.02em] lg:text-[88px] lg:leading-[0.9]"
            >
              Ways to tell your brand&apos;s <em className="italic">story</em>.
            </h2>
            <p className="mt-6 font-display text-[26px] font-normal italic leading-none text-deep lg:mt-12 lg:ml-[92px] lg:text-[32px]">
              choose your mix
            </p>
          </Reveal>
          <Reveal delay={150} className="mt-8 lg:col-start-3 lg:mt-[21px]">
            <p className="font-body text-[17px] font-normal leading-[1.5] lg:text-[18px]">
              No two brands have the same story. We plan a mix of content that
              shows your products, your process and the person behind them,
              so your feed feels like you.
            </p>
          </Reveal>
        </div>

        {/* 01: text left, three photos right */}
        <div className="mt-20 lg:mt-[130px] lg:flex lg:items-start lg:justify-between">
          <Text
            title="Product Stories"
            line="Let the details do the talking."
            body="Styled product photography that shows the texture, colour and small details your customers notice first."
            forWho="For launches, best sellers and everyday favourites."
            className="lg:mt-[111px] lg:w-[356px]"
          />
          <div className="mt-10 lg:mt-0 lg:w-[675px]">
            <StyleNumber n={1} className="text-right" />
            <div className="mt-4 grid grid-cols-3 gap-3 lg:mt-[19px] lg:gap-6">
              {[
                [brewBox, "Iced coffee in a branded box, shot for a client"],
                [amber, "An amber flatlay with jewellery, shot for a client"],
                [bodyLotion, "Body lotion with a flower, shot for a client"],
              ].map(([src, alt]) => (
                <div key={alt} className="relative aspect-[209/334] overflow-hidden bg-dark">
                  <Image
                    src={src}
                    alt={alt}
                    fill
                    sizes="(min-width: 1024px) 209px, 30vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 02: clip left, text beside it */}
        <div className="mt-24 lg:mt-[156px] lg:flex lg:items-start lg:gap-[50px] lg:pl-[245px]">
          <div className="w-full max-w-[320px] lg:w-[257px] lg:shrink-0">
            <StyleNumber n={2} />
            <Clip
              src="/videos/process-amija-desk-working.mp4"
              poster="/videos/process-amija-desk-working.jpg"
              label="Amija working on her laptop at a sunlit desk"
              className="mt-4 lg:mt-[18px]"
            />
          </div>
          <Text
            title="Founder-Led Content"
            line="The person behind the brand is often its best story."
            body="Reels and photos of you at work: your ideas, your values and the reasons you started, so people know who they are buying from."
            forWho="For founders ready to be seen."
            className="mt-8 lg:mt-[145px] lg:w-[515px]"
          />
        </div>

        {/* 03 to 05: three clips in a row, text underneath */}
        <ul className="mx-auto mt-24 grid max-w-[923px] gap-16 sm:grid-cols-2 lg:mt-[156px] lg:grid-cols-3 lg:gap-x-[76px]">
          {row.map((item, i) => (
            <li key={item.title}>
              <StyleNumber n={i + 3} />
              <Clip
                src={item.src}
                poster={item.poster}
                label={item.label}
                className="mt-4 max-w-[320px] lg:mt-[18px] lg:max-w-none"
              />
              <Text
                title={item.title}
                line={item.line}
                body={item.body}
                forWho={item.forWho}
                className="mt-7"
              />
            </li>
          ))}
        </ul>

        <Reveal className="mt-20 text-center lg:mt-24">
          <Button href="/#inquire">Plan your content mix</Button>
        </Reveal>
      </div>
    </section>
  );
};

export default ContentStyles;
