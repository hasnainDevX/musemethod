import Image from "next/image";
import AnnouncementBar from "../components/AnnouncementBar";
import SiteNav from "../components/SiteNav";
import Footer from "../components/Footer";
import paper from "../assets/textures/paper-fibre.jpeg";

export const metadata = {
  title: "Privacy Policy | Muse Method",
  description: "What Muse Method collects through this site, why, and how to ask me to see or delete it.",
  alternates: { canonical: "/privacy" },
};

// The privacy policy, in Amija's voice like the rest of the site: what the
// inquiry form and the feed audit pop-up collect, who handles it (EmailJS,
// Vercel, Elfsight's Instagram feed on Portfolio and Inquire, Unsplash photos
// on the free plan), the one thing kept in the visitor's browser (when the
// audit pop-up last showed), and how to ask for a copy or deletion. One
// reading column on cream paper. Plain-language draft: Amija should read it
// before launch, and a lawyer if she wants it checked against a specific law.

const UPDATED = "19 December 2026";
const EMAIL = "musemethod.manager@gmail.com";

const sections = [
  {
    title: "Who I am",
    body: [
      "This site belongs to Muse Method Agency, run by me, Amija Wento. Where this policy says I or me, it means me and Muse Method.",
      `If you have a question about your information, email me at ${EMAIL}.`,
    ],
  },
  {
    title: "What I collect",
    body: ["I only collect what you choose to send me:"],
    list: [
      "The inquiry form: your name, email, brand name, Instagram handle, the service you're interested in, how you heard about me and your message.",
      "The free feed audit: your Instagram handle and your email.",
    ],
    after: [
      "The free content plan is made in your own browser. The choices you pick there are not sent to me.",
    ],
  },
  {
    title: "How I use it",
    body: [
      "To reply to you, to prepare your feed audit or discovery call, and to work with you if you become a client. I don't sell your information, and I don't add you to a mailing list without asking first.",
    ],
  },
  {
    title: "Who helps me run the site",
    body: ["A few services handle parts of this site for me, each under its own privacy policy:"],
    list: [
      "EmailJS delivers what you send through the forms to my email inbox.",
      "Vercel hosts the site and keeps standard server logs, such as the pages visited and the address they were visited from.",
      "Elfsight shows my Instagram feed on the Portfolio and Inquire pages. It loads from Elfsight's servers and may set its own cookies.",
      "Some photos on the free plan page load from Unsplash.",
    ],
  },
  {
    title: "Cookies and your browser",
    body: [
      "This site doesn't use advertising or tracking cookies. It keeps one note in your browser: when you last saw the feed audit pop-up, so it doesn't keep appearing. The Instagram feed from Elfsight may set cookies of its own.",
    ],
  },
  {
    title: "How long I keep it",
    body: [
      "Messages and audit requests stay in my inbox while we're in touch, and for as long as I need them for my business records. Ask me and I'll delete yours sooner.",
    ],
  },
  {
    title: "Your choices",
    body: [
      `You can ask me for a copy of what you've sent, to correct it, or to delete it. Email ${EMAIL} and I'll reply within 30 days.`,
    ],
  },
  {
    title: "Changes",
    body: ["If this policy changes, I'll update it here and change the date at the top."],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <AnnouncementBar />
      <SiteNav variant="bar" />
      <main className="flex min-h-screen flex-col">
        <section
          aria-labelledby="privacy-heading"
          className="relative isolate border-b border-black px-6 section-y text-dark"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <Image src={paper} alt="" fill sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-light/75" />
          </div>

          <div className="mx-auto max-w-[640px]">
            <p className="type-label text-dark-muted">Last updated {UPDATED}</p>
            <h1 id="privacy-heading" className="mt-6 type-h2">
              Privacy policy
            </h1>
            <p className="mt-10 type-lead">
              A short, plain account of what this site collects, why, and how
              to ask me about it.
            </p>

            {sections.map((section) => (
              <div key={section.title} className="mt-16 border-t border-gold pt-10">
                <h2 className="type-h3">{section.title}</h2>
                {section.body.map((text) => (
                  <p key={text} className="mt-5 type-body">
                    {text}
                  </p>
                ))}
                {section.list && (
                  <ul className="mt-5 flex flex-col gap-4">
                    {section.list.map((item) => (
                      <li
                        key={item}
                        className="relative pl-8 type-body before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-4 before:bg-gold"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
                {section.after?.map((text) => (
                  <p key={text} className="mt-5 type-body">
                    {text}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
