// The free four-week content plan (/plan). Pure functions and data only, so
// the plan can be tested in Node (tests/contentPlan.test.mjs) and printed,
// exported to a calendar file or drawn on the story card from one source.
//
// A plan walks people down the same four stages as the funnel on the
// services page: Discover, Connect, Trust, Book. The goal sets the mix of
// stages; the industry picks the ideas. Every week runs in funnel order, so
// each week moves people one step closer to a booking. Nothing is random:
// the same choices always give the same plan.
//
// Draft copy, for the final copy pass.

export const STAGES = [
  {
    id: "discover",
    name: "Discover",
    color: "#C9BFAF",
    job: "Reaches people who have never heard of you.",
  },
  {
    id: "connect",
    name: "Connect",
    color: "#BF914A",
    job: "Gives new followers a reason to stay and keep watching.",
  },
  {
    id: "trust",
    name: "Trust",
    color: "#7A6E5D",
    job: "Turns interest into belief with proof and process.",
  },
  {
    id: "book",
    name: "Book",
    color: "#3D0F13",
    job: "Makes the next step easy for people who are ready.",
  },
];

export const INDUSTRIES = [
  { id: "beauty", name: "Beauty & skincare" },
  { id: "fashion", name: "Fashion & jewellery" },
  { id: "lifestyle", name: "Lifestyle & cafés" },
  { id: "salons", name: "Salons & studios" },
];

export const GOALS = [
  {
    id: "discover",
    name: "Be discovered",
    line: "Reach people who have never heard of you.",
    mix: { discover: 0.4, connect: 0.3, trust: 0.2, book: 0.1 },
  },
  {
    id: "trust",
    name: "Build trust",
    line: "Turn followers into fans who believe in you.",
    mix: { discover: 0.2, connect: 0.3, trust: 0.35, book: 0.15 },
  },
  {
    id: "book",
    name: "Fill your bookings",
    line: "Turn interest into orders and appointments.",
    mix: { discover: 0.15, connect: 0.2, trust: 0.3, book: 0.35 },
  },
];

export const FREQUENCIES = [3, 4, 5];

// Which days of the week (0 = Monday) carry a post
const POST_DAYS = {
  3: [0, 2, 4],
  4: [0, 1, 3, 5],
  5: [0, 1, 2, 4, 6],
};

// Ideas: [format, title, idea]. Each industry has three per stage; five
// shared ones per stage fill the rest, so even a five-a-week plan never
// repeats an idea.
const SHARED = {
  discover: [
    ["Reel", "A trend, in your voice", "Take one trending sound and let your product deliver the punchline."],
    ["Reel", "The three-second hook", "Start on the most surprising frame, then explain what they are seeing."],
    ["Reel", "Collab with a local creator", "Hand them your product and let them film their first try."],
    ["Carousel", "Myth vs truth", "Slide one: the myth everyone believes. Slide two: what is actually true."],
    ["Reel", "Before and after", "Show the start, cut on the beat, and land on the finish."],
  ],
  connect: [
    ["Stories", "A day with the team", "Five frames from opening to close. No editing needed."],
    ["Carousel", "Meet the founder", "Why you started, in five slides and one photo of you."],
    ["Photo", "Your space, in good light", "One quiet photo of where the work happens."],
    ["Stories", "This or that", "Two options and a poll. One tap for them, a lesson for you."],
    ["Carousel", "Things we say no to", "Five things you will never do, and the reason for each."],
  ],
  trust: [
    ["Carousel", "A client's results", "Their words on the first slide and the proof on the rest."],
    ["Reel", "How it's made", "Thirty seconds from raw material to the finished piece."],
    ["Carousel", "Questions we get every week", "Answer the five most common, one per slide."],
    ["Photo", "A review, framed", "One line from a review, set on your brand colours."],
    ["Reel", "The detail most people miss", "Zoom in on the part that took the longest to get right."],
  ],
  book: [
    ["Photo", "The offer, said plainly", "What it is, who it is for and how to get it."],
    ["Stories", "Last spots this week", "A countdown sticker and a link, nothing else."],
    ["Carousel", "How to book, step by step", "Three slides from the link in bio to a confirmed booking."],
    ["Reel", "What happens after you book", "Walk them through the first visit or the unboxing."],
    ["Stories", "Message us one word", "Ask them to send one word to get the details."],
  ],
};

const BY_INDUSTRY = {
  beauty: {
    discover: [
      ["Reel", "The texture shot", "Swatch it slowly, close to the lens, with no talking."],
      ["Reel", "A routine in fifteen seconds", "Three products, three steps, one clean shelf."],
      ["Carousel", "Ingredient spotlight", "One ingredient: what it does, and what it does not."],
    ],
    connect: [
      ["Photo", "The shelf at home", "Your products where real people keep them."],
      ["Stories", "Shade or scent vote", "Let them choose what you restock next."],
      ["Carousel", "Why we made this", "The problem you had that started it all."],
    ],
    trust: [
      ["Reel", "Four weeks of use", "Day one beside day twenty-eight, in the same light."],
      ["Carousel", "The label, explained", "Read your ingredient list out loud, line by line."],
      ["Photo", "A customer's shelf", "Share their photo with their own words."],
    ],
    book: [
      ["Photo", "The bundle", "Three favourites together, at one price."],
      ["Stories", "Back in stock", "The product, a link sticker, and that is all."],
      ["Reel", "Gift it", "Wrap it on camera and show the price at the end."],
    ],
  },
  fashion: {
    discover: [
      ["Reel", "One piece, three ways", "Day, desk and dinner in under twenty seconds."],
      ["Reel", "On the hand", "Light catching the piece as it moves."],
      ["Carousel", "How to layer", "Start with one chain and build to three."],
    ],
    connect: [
      ["Photo", "The workbench", "Tools, offcuts and coffee, just as it is."],
      ["Stories", "Which would you wear?", "Two pieces side by side and a poll."],
      ["Carousel", "The story behind the name", "Where this collection's name came from."],
    ],
    trust: [
      ["Reel", "Made by hand", "The longest step, filmed from start to finish."],
      ["Carousel", "The care guide", "How to keep it looking new for years."],
      ["Photo", "Worn by you", "A customer photo with their first-wear story."],
    ],
    book: [
      ["Photo", "New in, with the price", "A clean background, a clear price and the link."],
      ["Stories", "Made to order is open", "The dates, the spots left and a link."],
      ["Reel", "Packing your order", "Box, ribbon, note, and out the door."],
    ],
  },
  lifestyle: {
    discover: [
      ["Reel", "The pour", "Slow motion, one drink, the sound turned up."],
      ["Reel", "Ten seconds of the morning", "Doors open, the first order, the first smile."],
      ["Carousel", "The off-menu order", "The order only your regulars know about."],
    ],
    connect: [
      ["Photo", "The corner table", "The seat everyone asks for, in morning light."],
      ["Stories", "Name the new drink", "Three names and a poll to pick one."],
      ["Carousel", "Meet the team", "One face and one favourite order per slide."],
    ],
    trust: [
      ["Reel", "From bean to cup", "Where it comes from and who roasts it."],
      ["Photo", "A regular's review", "Their words over a photo of their usual."],
      ["Carousel", "What's in season", "The local produce on this week's menu."],
    ],
    book: [
      ["Photo", "This week's special", "One dish, one price and the days it is on."],
      ["Stories", "A table this weekend?", "A booking link and the times still free."],
      ["Reel", "Events this month", "The dates, a glimpse and how to save a seat."],
    ],
  },
  salons: {
    discover: [
      ["Reel", "The transformation", "Before, the process, and the turn to the mirror."],
      ["Reel", "Sound on: the studio", "Ten seconds of the sounds of your space."],
      ["Carousel", "Which style suits you?", "Face shapes and the looks that flatter each one."],
    ],
    connect: [
      ["Photo", "The view from the chair", "What your clients see, in soft light."],
      ["Stories", "Ask the artist", "A question box, answered the next day."],
      ["Carousel", "Meet the artists", "One artist and their signature look per slide."],
    ],
    trust: [
      ["Reel", "Aftercare in thirty seconds", "How to keep the result looking fresh at home."],
      ["Carousel", "Client results", "Real clients, the same light, shared with their OK."],
      ["Photo", "A review, in their words", "One line from a happy client, framed."],
    ],
    book: [
      ["Photo", "Open spots this week", "The days, the times and the link to book."],
      ["Stories", "A last-minute opening", "One spot and one tap to claim it."],
      ["Reel", "Your first visit", "From the door to the mirror in fifteen seconds."],
    ],
  },
};

const find = (list, id) => list.find((item) => item.id === id) || list[0];

// How many posts each stage gets: largest remainder, so the counts add up
// exactly, and every stage gets at least one post.
export const stageCounts = (total, mix) => {
  const raw = STAGES.map((s) => total * mix[s.id]);
  const counts = raw.map((n) => Math.max(1, Math.floor(n)));
  let left = total - counts.reduce((a, b) => a + b, 0);
  const order = raw
    .map((n, i) => ({ i, rest: n - Math.floor(n) }))
    .sort((a, b) => b.rest - a.rest || a.i - b.i);
  for (let k = 0; left > 0; k = (k + 1) % order.length, left--) counts[order[k].i]++;
  for (let i = counts.length - 1; left < 0; i = (i - 1 + counts.length) % counts.length) {
    if (counts[i] > 1) {
      counts[i]--;
      left++;
    }
  }
  return Object.fromEntries(STAGES.map((s, i) => [s.id, counts[i]]));
};

// Spread the stages evenly through the month (smooth weighted round robin),
// so no week is all Discover and another all Book.
const spread = (counts) => {
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const current = Object.fromEntries(STAGES.map((s) => [s.id, 0]));
  const order = [];
  for (let n = 0; n < total; n++) {
    STAGES.forEach((s) => (current[s.id] += counts[s.id]));
    const pick = STAGES.reduce((best, s) => (current[s.id] > current[best.id] ? s : best), STAGES[0]);
    current[pick.id] -= total;
    order.push(pick.id);
  }
  return order;
};

// Local midnight, so dates never shift with time zones
const atMidnight = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());

// The Monday the plan starts on: today if it is Monday, else the next one
export const nextMonday = (from) => {
  const day = atMidnight(from);
  const ahead = (8 - day.getDay()) % 7;
  day.setDate(day.getDate() + ahead);
  return day;
};

export const addDays = (date, days) => {
  const next = atMidnight(date);
  next.setDate(next.getDate() + days);
  return next;
};

// The plan: four weeks of posts, each with its day, format, stage and idea.
// `start` is the Monday of week one (a Date), or null to leave dates off.
export const buildPlan = ({ industry, goal, perWeek, start = null }) => {
  const ind = find(INDUSTRIES, industry);
  const aim = find(GOALS, goal);
  const per = FREQUENCIES.includes(perWeek) ? perWeek : 4;
  const total = per * 4;
  const counts = stageCounts(total, aim.mix);
  const order = spread(counts);

  // The ideas for each stage, the industry's own first, then the shared ones
  const pools = Object.fromEntries(
    STAGES.map((s) => [s.id, [...BY_INDUSTRY[ind.id][s.id], ...SHARED[s.id]]]),
  );
  const used = Object.fromEntries(STAGES.map((s) => [s.id, 0]));
  const stageIndex = Object.fromEntries(STAGES.map((s, i) => [s.id, i]));

  const weeks = [0, 1, 2, 3].map((w) => {
    // This week's stages, in funnel order
    const stages = order.slice(w * per, w * per + per).sort((a, b) => stageIndex[a] - stageIndex[b]);
    const posts = stages.map((stage, i) => {
      const [format, title, idea] = pools[stage][used[stage]++ % pools[stage].length];
      const dayOfWeek = POST_DAYS[per][i];
      const offset = w * 7 + dayOfWeek;
      return {
        id: `w${w + 1}-${dayOfWeek}`,
        week: w + 1,
        dayOfWeek,
        date: start ? addDays(start, offset) : null,
        stage,
        format,
        title,
        idea,
      };
    });
    return { week: w + 1, start: start ? addDays(start, w * 7) : null, posts };
  });

  return {
    industry: ind,
    goal: aim,
    perWeek: per,
    total,
    counts,
    start,
    weeks,
    posts: weeks.flatMap((w) => w.posts),
  };
};

export const DAY_NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const stageOf = (id) => find(STAGES, id);

// ---- Calendar file (.ics), for Google, Apple and Outlook calendars ----

const pad = (n) => String(n).padStart(2, "0");
const icsDate = (d) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
const icsStamp = (d) =>
  `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`;

// Text values escape backslashes, semicolons, commas and new lines
export const icsEscape = (text) =>
  String(text).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");

// Lines longer than 75 bytes fold onto the next line after a space
export const icsFold = (line) => {
  const encoder = new TextEncoder();
  const parts = [];
  let current = "";
  let limit = 75;
  for (const ch of line) {
    if (encoder.encode(current + ch).length > limit) {
      parts.push(current);
      current = ch;
      limit = 74; // the leading space of a folded line counts
    } else {
      current += ch;
    }
  }
  parts.push(current);
  return parts.join("\r\n ");
};

// One all-day event per post. `now` stamps the file (DTSTAMP).
export const toICS = (plan, now = new Date()) => {
  if (!plan.start) throw new Error("The plan needs a start date for a calendar file.");
  const stamp = icsStamp(now);
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Muse Method//Content Plan//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${icsEscape("Content plan - Muse Method")}`,
  ];
  plan.posts.forEach((post) => {
    const stage = stageOf(post.stage);
    lines.push(
      "BEGIN:VEVENT",
      `UID:${icsDate(post.date)}-${post.id}-${plan.industry.id}-${plan.goal.id}@musemethod`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${icsDate(post.date)}`,
      `DTEND;VALUE=DATE:${icsDate(addDays(post.date, 1))}`,
      `SUMMARY:${icsEscape(`${post.format}: ${post.title}`)}`,
      `DESCRIPTION:${icsEscape(
        `${post.idea}\n\nStage: ${stage.name}. ${stage.job}\n\nPlanned with Muse Method`,
      )}`,
      "TRANSP:TRANSPARENT",
      "END:VEVENT",
    );
  });
  lines.push("END:VCALENDAR");
  return lines.map(icsFold).join("\r\n") + "\r\n";
};
