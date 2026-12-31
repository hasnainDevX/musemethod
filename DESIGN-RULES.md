# Muse Method: the rules

Every rule for this site in one place. Read this whole file before any change. Check the change against it before showing it. When Muhammad gives a new rule, add it here the same day.

Site: Muse Method Agency, social media management by Amija Wento for beauty, fashion and lifestyle brands. Instagram @musemethod.agency. Built by Muhammad Hasnain (Hasnain Webstudio). Repo github.com/hasnainDevX/musemethod, branch main, preview musemethod.vercel.app.

---

## 1. How to work

- Propose every change first: what and why. Wait for a yes. A direct instruction ("make the form white") is the yes for that change. A skipped question is not a yes.
- After each change, list exactly which files changed and what changed. No silent edits.
- Never revert Muhammad's own edits. They are deliberate.
- Applying the design skills (24 Dec 2026): polish fixes (type, spacing, motion, colour, copy details) can go ahead and are reported after. Adding or removing a section, or changing a section's layout, needs his yes first.
- When he criticises a section, fix the faults inside its existing layout first. Don't redesign it.
- Run the dev server and check in the browser (desktop 1366px and phone 375px) before saying something works. Also run `npx eslint app`, `npm test` and `npx next build`.
- Commit or push only when he says so.
- Short replies.
- Plain JS/JSX, no TypeScript. Tailwind v4, tokens in `@theme` in `app/globals.css`. Read `node_modules/next/dist/docs/` before writing Next code (see AGENTS.md).

## 2. Safety

- Never type passwords or credentials. He or Amija signs in.
- Never create accounts (EmailJS, Elfsight, Formspree) without his yes.
- Downloads need a yes first, naming the file, source and size.
- Don't run unknown npm packages or scripts from strangers.
- No real keys in code. EmailJS keys go in `.env.local` and on Vercel only.
- Decline non-essential cookies on reference sites.

## 3. Colour

| Token | Hex | Use |
|---|---|---|
| dark | #362017 | dark bands, backgrounds |
| deep (oxblood) | #3D0F13 | statement bands, buttons |
| gold | #BF914A | hairlines, small marks, hover only |
| light (cream) | #F2EDE0 | small touches only, never a ground |
| white | #FFFFFF | grounds, text on dark |
| black | #000000 | text on light, logo, nav links, photo washes |

- **Text is pure black or pure white only.** Never text-dark, text-light, text-dark-muted, text-light-muted, or faded versions of them. Black on light grounds, white on photos, dark and oxblood. (24 Dec 2026: "they do not provide contrast".)
- Photo washes are always `bg-black/NN` or `from-black/NN`, never dark/NN.
- Settled 24 Dec 2026 ("i still see text is not black"): no oxblood, gold or faded text either, at rest. Gold stays for hairlines, drawn ornaments and hover only. The footer wordmark is solid white.

## 4. Type

- Two fonts only: Bodoni Moda (display) and Montserrat (body).
- Use the `type-*` utilities in globals.css: type-display, type-h2, type-h3, type-quote (client words, Bodoni italic), type-tagline (other italic lines), type-lead, type-body, type-label. No one-off sizes, except deliberate graphic words (hero words, marquees, the Process giant word, the footer wordmark).
- Headings stay small and calm: type-h2 is 30/34/40px, type-display 40/48/60px. Never push headings to 56px or more. Headings run 2 to 3 lines and use text-wrap: balance.
- Labels 12px with +0.14em tracking. Never tiny over-tracked capitals (11px, +0.3em).
- Body lines no longer than about 65 characters. No all-caps paragraphs.

- Weights (24 Dec 2026, "very thin fonts ... hard to read"): Bodoni is 600 (headings, hero headings, h3s, quotes, taglines, marquees, any font-display text; 500 still looked thin on dark bands); only the giant graphic words stay 400. Montserrat paragraphs at 16/17px stay 300 (he picked the Portfolio "Three set-ups" paragraph as the model). Montserrat at 15px or smaller, labels, form fields and the footer are 400 or more.
- No small italics: taglines, quotes, captions and body text are upright. Italic stays only on the giant graphic words (home hero, footer and menu wordmarks, preloader) and the hero heading words.
- Headings (type-display, type-h2) are tracked -0.02em (24 Dec 2026, from his 7-details checklist).
- No text smaller than 11px outside the phone mockups (the footer line was 8px).
- Quotes and captions use text-wrap: pretty, so no word sits alone on the last line.

## 5. Spacing

- Every section uses `section-y`: 112 / 144 / 184px. Boxes of words over photos use `panel-pad` at max-w-[760px].
- Text inside any card or box sits at least 48px from its edges (56px+ above and below).
- A title sits 12px+ above its italic line and 20px+ above body text.
- Words stay 48px+ from any photo.
- He wants more air rather than smaller type.
- Sections take `border-y border-black` where they meet.

## 5b. Motion

- One easing curve for everything that eases out: `ease-brand` / `var(--ease-brand)`, cubic-bezier(0.22, 1, 0.36, 1). Loops and on-screen movement keep their own ease-in-out.
- Hovers about 300ms. Larger moves about 700ms. No fade-ins on scroll.

## 6. Shapes, frames, buttons

- Square corners. Photos and cards sit straight, never tilted. No drop shadows on photos, cards or section edges.
- The one frame: a thin hairline inset (gold on cream, cream on photos). No scalloped, stamp or film frames.
- Exception: an ornate gold baroque mirror frame (from nccreate.site) can hold one spotlight photo, one per page at most. It needs a real frame cut-out, never AI.
- One shared Button (`app/components/Button.jsx`): solid oxblood with white caps, dark brown on hover. `tone="dark"` adds a cream border on dark photos and oxblood bands. Never cream-at-rest buttons.
- Footer credit reads "Website designed by Hasnain Webstudio", linked to hasnainwebstudio.com. The credit line sits on the footer's own oxblood in white text, never on a separate white strip (28 Dec 2026).
- Text links: type-label with a gold underline.
- Bullets: a short gold hairline, never icons or arrows.
- Nav: sticky, white bar with a solid black bottom border, no shadow. Links black, 13px, medium weight (500), never thin (24 Dec 2026).
- Cards and boxes on photos (Process) are white, not cream (24 Dec 2026). Home's second section is plain white with no texture.
- Textures: subtle paper, linen or stone only.

## 7. Copy

- Site copy speaks as Amija in the first person: "I", "my", "me". Never "Amija will..." and never the agency "we/us/our". "We" only means the visitor and Amija together.
- Testimonials, quotes and alt text stay in the third person.
- Calm and editorial. No exclamation marks. No dashes in copy.
- Never make up testimonials, clients, handles or stats. The real ones are Mildred Estrada (brand strategy deck, done-for-you content, content calendar) and Niya's Takeout (strategy deck, Notion portal). Both agreed to be shown.

## 8. Images and video

- Real photos only, never AI images.
- Amija's own photos for her pages. Not on /plan, and never dressed up as another brand's feed.
- Stock only where her photos would pose as fake client work: Unsplash (free licence, never Unsplash+) or Pexels. No Pinterest.
- Never stand big typography or numbers in for missing images. Ask for images instead.
- Use as few videos as possible. Keep them small (re-encode with ffmpeg, no audio).
- The Inquire page has no video: the picture beside the form is her professional photo, smiling with her laptop (app/assets/team/amija-laptop.jpg). Amija asked for a professional photo or the logo there, not the desk still (29 Dec 2026).

## 8b. Speed, search and AI agents (27 Dec 2026)

- Every looping clip goes through `app/components/LazyVideo.jsx` (loads near the screen, pauses off it; `eager` only for a page's opening clip). Never a bare `<video autoPlay>`. Clips are 24fps, 540 to 900px wide; aim for under 1MB, 1.8MB at most. The one exception is Home's hero, which must look perfect (31 Dec 2026): made straight from the 4K original, 1920x1280 for wide screens (`wideSrc`) and 1080x1920 for phones, at 30fps. Never shrink it for speed.
- A changed clip needs a new file name: browsers keep `/videos` and `/feeds` for 30 days.
- Paper and linen textures use `quality={50}` (75 on Home's testimonials, where the contrast is raised and 50 shows blocks).
- Facts and prices for Google and AI assistants live in `app/lib/business.js` (structured data and `/llms.txt`). A price change goes there, in ServiceDetails.jsx, SocialMediaManagement.jsx and `app/lib/faqs.js`.
- Forms keep their `toolname` and `tooldescription` (WebMCP), without `toolautosubmit`: the visitor always presses send.
- The audit pop-up opens after 5 seconds and the visitor's first scroll, tap or key.
- Typing words keep space for their longest word, so nothing jumps.

## 9. What reads as "AI slop" to him (never do these)

- Tiny over-tracked capitals, identical gaps everywhere, a giant word about 3x the other lines.
- Tilted or framed photos, sticker badges, flat colour backgrounds with no texture.
- Dark bands touching with no contrast between them. Grey or brown text with no contrast.
- Stacked service cards. Several identical tall cards. Numbers standing in for photos.
- Dots, dashes and counters as decoration ("01 / 05", dot separators).
- Copying one reference site's whole run of sections.

### The 20 signs of AI slop (beshhq on Instagram, shared 24 Dec 2026)

None is bad alone; the pile-up is what reads as AI. Avoid them all on new work:

1. Arrows on every button
2. Little dots between words
3. Overused eyebrows (small capitals above every heading)
4. Cream backgrounds
5. One italic word in the headline
6. Sparkle icons
7. Everything in a card
8. The word "quiet"
9. Numbered sections (01, 02, 03)
10. Pulsing green dots
11. Blurry glows behind the hero
12. Instrument Serif
13. Coloured left borders
14. Three icon cards in a row
15. Pills above the headline
16. The word "real"
17. Made-up stats
18. Two-word sentences
19. Sections fading in on scroll
20. Dithering

Fixed on 24 Dec 2026 (keep it this way):
- No arrows on buttons or links.
- Marquees: no dots, dashes or marks between repeats, and no italic words (24 Dec 2026).
- No dots between words: Process steps, founder credits, the funnel stage, the Portfolio phone, client credits (name and work on two lines), the plan sheet and story card, the Inquire ring.
- Small capital labels over headings removed on Services, Portfolio and /plan. At most one per page, in the hero.
- No 01, 02, 03 counters (Services, Process, the funnel, the phone).
- Italic words only in each page's hero heading, plus "Hi, I'm *Amija.*" on About. Every other heading is upright.
- "Quiet" and "real" are gone from the copy.
- No fade-in on scroll: Reveal.jsx is now a plain wrapper. Parallax inside photos stays (his choice).
- Grounds are white, not cream (24 Dec 2026: "its bg color that makes it so bad everywhere"). Textures sit under a white wash. Cream stays only in small touches (the announcement bar, the funnel fill, phone and card mock-ups, button hover).

## 10. Using references

- When he sends a reference, measure it in the browser (fonts, sizes, spacing, colours) and keep its distinctive moves. Don't strip them for "safety".
- Take the composition (layout, scale, overlap, motion), never its colours, corners, tilts, icons or button styles. Dress it in these rules.
- Take each section from a different reference. Say which reference each came from.
- Compare side by side with the reference at 1366px and on phone, then fix the differences before reporting.
- Sites he likes: occasionsbynicole.com, clovereventdesign.com, thevogueveil.com, thehouseofsocial.co.uk, nccreate.site, alignedoperationsco.com, lncstudio.com, bottegagelato.com.
- He does not want stacked folder cards (alignedoperationsco).
- No boxed quote cards: client words are pull quotes (Home: staggered, gold brush under the key phrase).

## 11. Checklist he shared: "7 details that make a site look expensive"

From designbyshiv._ on Instagram, 24 Dec 2026. Not applied yet. Ask before changing the site to match.

1. Eased motion, 0.7s. (Site now: mostly 0.3s, about 11 easing curves.)
2. Headings tracked −2% to −4%. (Site now: −1%.)
3. 4 font sizes. (Site now: 8 type styles plus about 30 one-off sizes.)
4. 120px+ between sections. (Site passes: 112 to 184px.)
5. One accent colour. (Site now: gold and oxblood both.)
6. Real work, no stock. (Site now: Unsplash stand-ins on /plan only.)
7. One grid. (Site now: about 20 container widths.)

Also from his earlier references: space, strong typography, high-quality imagery, restrained palette, consistency, less clutter, good mobile design.

## 12. Decisions already made

- Home has no Featured Work section, and Home's second section (WhyItMatters) has no images.
- The Portfolio page is called Work everywhere, at /work (28 Dec 2026). /portfolio redirects there.
- The site must convert (28 Dec 2026). Each page runs: is this for me, what I get, proof, then an invitation, and ends on a booking button. The main button on every page reads "Book a free discovery call". A service's own button opens Inquire with that service chosen (`/booking?service=id`). The form asks for as little as possible: last name and "how did you hear" are optional.
- Home's testimonials are oxblood with a soft handmade paper texture (texture2.png, 31 Dec 2026, in place of the linen; keep it subtle, no grid lines or dark specks): one quote at a time in the middle, a simple arrow on each side, and a thin gold olive branch in two opposite corners (28 Dec 2026). The "Meet the founder" marquee under them is dark brown. Home only; About and Services keep the white box over a photo.
- "My philosophy" lives on About.
- Home's "Looking for something a little custom?" band is oxblood with white text, like the FAQ (27 Dec 2026). Plain, no background lines (28 Dec 2026).
- Interactive features he chose: the PlanToFeed drag on the Work page (moved from /plan, 28 Dec 2026), the real-size scrolling phone of Amija's feeds on Work, a "find your feed" quiz (not built). He turned down Instagram-story testimonials, the caption toggle and hover clips.
- The announcement bar can be closed. The preloader shows on Home only, for 3 seconds.
- Smooth scrolling was removed. The custom scrollbar stays.

## 13. Launch status

Done: titles and descriptions, favicon and icons, link previews, sitemap and robots, 404 page, privacy page, lighter videos, Elfsight widget `55007c4f-6e67-4e86-b3c7-734e9d055faf` (in Muhammad's account), EmailJS keys in `.env.local` (24 Dec 2026; still to add on Vercel).

Amija's answers (her email, 23 Dec 2026):
- The skincare and haircare items are sample content for her UGC portfolio, not a client. The jewellery and leather pouch content was free UGC she made for Slide Jewelry. The Portfolio feeds say so.
- The phone number +1 480 252 5744 is published (footer).
- Prices from her Canva "Pricing and service guide" (24 Dec 2026): management from $525 a month, done-for-you from $225, content strategy from $275, brand strategy from $350, Instagram audit about $75, consulting call about $55. UGC from her "Content Shoot Service Guide": videos from $125, photos from $75.

- She read the privacy page and said it looks good. Slide Jewelry can be named. ThriftyGirl stays as it is: whether it is a client or sample work was asked, and Muhammad said it doesn't matter (relayed by Muhammad, after 24 Dec 2026).

Nothing is waiting on Amija. Development is done. Domain and hosting setup (with the EmailJS keys on Vercel and a test email from the live site) is the separate last phase, not development: don't list it as unfinished site work.

Mildred's picture on Portfolio is her own Instagram feed on a phone, from slide 8 of her deck. Never use the deck cover's tablet photo (it shows another creator's feed) or the mood board (other people's photos).

The footer year is fixed at 2026. Change it if launch is in 2027.

## 14. Design skills

Installed 24 Dec 2026 in ~/.claude/skills (all projects), use them on every design change:
- **Impeccable** (github.com/pbakaus/impeccable): design commands such as audit, polish, typeset. Its commands download its own engine from the project's GitHub releases on first use.
- **Taste Skill** (github.com/Leonxlnx/taste-skill): taste-skill with its art-direction subskills, and taste-copywriting. Instruction files only; the example galleries were left out.
- **Emil Kowalski's skills** (github.com/emilkowalski/skills): emil-design-eng, animate, improve-animations, review-animations, fix-layout-shift and the rest.
- **Frontend Design** (Anthropic): already installed.
- **Awwwards MCP** (INSANE0777/awwwards-mcp, npm awwwards-mcp pinned at 1.24.0): added to his user config. It loads in new sessions.
