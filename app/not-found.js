import Image from "next/image";
import Link from "next/link";
import SiteNav from "./components/SiteNav";
import Footer from "./components/Footer";
import Button from "./components/Button";

// The 404 page, for any address the site doesn't have. Built like the
// site's other photo bands (Client Love, the services call to action): a
// photo of Amija's hand on her laptop keys under a 15% black wash, and centred on it a
// white box with a 1px rule, a heading, a line and the way back. Next.js
// sends the 404 status and a noindex tag for it.

export default function NotFound() {
  return (
    <>
      <SiteNav variant="bar" />
      <main className="flex flex-col">
        <section
          aria-labelledby="not-found-heading"
          className="relative isolate grid min-h-[78svh] place-items-center border-b border-black px-6 section-y text-center text-dark"
        >
          <Image
            src="/videos/amija-typing-closeup-poster.jpg"
            alt=""
            fill
            preload
            sizes="100vw"
            className="-z-10 object-cover object-[50%_85%]"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/15" />

          <div className="mx-auto w-full max-w-[760px] border border-dark/60 bg-white panel-pad">
            <p className="type-label text-dark-muted">Page not found</p>
            <h1 id="not-found-heading" className="mx-auto mt-6 max-w-[560px] type-h2">
              This page has moved on
            </h1>
            <p className="mx-auto mt-7 max-w-[420px] type-body">
              The link may be old, or the page may have a new home. Start
              again from my homepage, or plan your next four weeks while
              you&apos;re here.
            </p>
            <Button href="/" className="mt-10">
              Back to home
            </Button>
            <p className="mt-8">
              <Link
                href="/plan"
                className="inline-block border-b border-gold pb-1 type-label text-deep transition-colors duration-300 hover:border-deep motion-reduce:transition-none"
              >
                Plan your next four weeks
              </Link>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
