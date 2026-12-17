// The shareable story card for the content plan: a 1080 x 1920 image in the
// brand's look, drawn on a canvas in the visitor's browser. Cream paper, one
// gold hairline frame, the logo, the goal in Bodoni, the four weeks as dots
// coloured by funnel stage (deeper colour, closer to a booking), the stage
// mix, and the Instagram handle to tag. The words stay 250px clear of the
// top and bottom, where Instagram lays its story bars. Nothing leaves the
// browser until the visitor saves or shares it.

import { STAGES, DAY_NAMES } from "../../lib/contentPlan";

const W = 1080;
const H = 1920;
const CREAM = "#F2EDE0";
const DARK = "#362017";
const DEEP = "#3D0F13";
const GOLD = "#BF914A";
const MUTED = "#7A6E5D";
const LIGHT_MUTED = "#C9BFAF";

// The card's line about the goal, in the visitor's own voice
const GOAL_LINE = {
  discover: "be discovered",
  trust: "build trust",
  book: "fill my bookings",
};

const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

// The two brand fonts as next/font named them (read from the CSS variables)
const fontFamilies = () => {
  const css = getComputedStyle(document.documentElement);
  return {
    display: css.getPropertyValue("--font-bodoni-moda").trim() || "serif",
    body: css.getPropertyValue("--font-montserrat").trim() || "sans-serif",
  };
};

// Small capitals with even letter spacing, centred on x
const spaced = (ctx, text, x, y, spacing) => {
  const chars = [...text];
  const widths = chars.map((c) => ctx.measureText(c).width);
  const total = widths.reduce((a, b) => a + b, 0) + spacing * (chars.length - 1);
  let cursor = x - total / 2;
  ctx.textAlign = "left";
  chars.forEach((c, i) => {
    ctx.fillText(c, cursor, y);
    cursor += widths[i] + spacing;
  });
};

const hairline = (ctx, x, y, width) => {
  ctx.fillStyle = GOLD;
  ctx.fillRect(x - width / 2, y, width, 2);
};

export const drawStoryCard = async ({ plan, paperSrc, logoSrc }) => {
  const { display, body } = fontFamilies();
  await Promise.all([
    document.fonts.load(`400 80px ${display}`),
    document.fonts.load(`italic 400 110px ${display}`),
    document.fonts.load(`300 34px ${body}`),
    document.fonts.load(`500 26px ${body}`),
  ]);
  const [paper, logo] = await Promise.all([loadImage(paperSrc), loadImage(logoSrc)]);

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  ctx.textBaseline = "alphabetic";

  // Paper under a cream wash, as on the site
  const scale = Math.max(W / paper.width, H / paper.height);
  const pw = paper.width * scale;
  const ph = paper.height * scale;
  ctx.drawImage(paper, (W - pw) / 2, (H - ph) / 2, pw, ph);
  ctx.fillStyle = CREAM;
  ctx.globalAlpha = 0.72;
  ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha = 1;

  // The one frame: a gold hairline set in from the edge
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 2;
  ctx.strokeRect(56, 56, W - 112, H - 112);

  // Logo
  const logoH = 92;
  const logoW = (logo.width / logo.height) * logoH;
  ctx.drawImage(logo, (W - logoW) / 2, 250, logoW, logoH);

  // Label and headline
  ctx.fillStyle = MUTED;
  ctx.font = `500 26px ${body}`;
  spaced(ctx, "MY NEXT FOUR WEEKS", W / 2, 420, 6);

  ctx.textAlign = "center";
  ctx.fillStyle = DARK;
  ctx.font = `400 76px ${display}`;
  ctx.fillText("A month to", W / 2, 522);
  ctx.fillStyle = DEEP;
  ctx.font = `italic 400 110px ${display}`;
  ctx.fillText(GOAL_LINE[plan.goal.id] || plan.goal.name.toLowerCase(), W / 2, 636);

  ctx.fillStyle = DARK;
  ctx.font = `300 34px ${body}`;
  ctx.fillText(`${plan.industry.name}  ·  ${plan.perWeek} posts a week`, W / 2, 706);
  hairline(ctx, W / 2, 752, 90);

  // The four weeks: a dot for every day, a full circle for every post
  const left = 300;
  const step = 98;
  const top = 900;
  const rowStep = 100;
  ctx.fillStyle = MUTED;
  ctx.font = `500 24px ${body}`;
  DAY_NAMES.forEach((day, i) => spaced(ctx, day[0], left + i * step, 830, 0));
  plan.weeks.forEach((week, w) => {
    const y = top + w * rowStep;
    ctx.fillStyle = MUTED;
    ctx.font = `italic 400 34px ${display}`;
    ctx.textAlign = "right";
    ctx.fillText(`Week ${week.week}`, left - 70, y + 12);
    for (let d = 0; d < 7; d++) {
      const post = week.posts.find((p) => p.dayOfWeek === d);
      const x = left + d * step;
      ctx.beginPath();
      if (post) {
        ctx.fillStyle = STAGES.find((s) => s.id === post.stage).color;
        ctx.arc(x, y, 30, 0, Math.PI * 2);
      } else {
        ctx.fillStyle = LIGHT_MUTED;
        ctx.arc(x, y, 6, 0, Math.PI * 2);
      }
      ctx.fill();
    }
  });

  // The stage mix
  STAGES.forEach((stage, i) => {
    const y = 1310 + i * 66;
    ctx.fillStyle = stage.color;
    ctx.fillRect(236, y - 26, 26, 26);
    ctx.fillStyle = DARK;
    ctx.textAlign = "left";
    ctx.font = `400 42px ${display}`;
    ctx.fillText(stage.name, 292, y);
    ctx.textAlign = "right";
    ctx.font = `300 32px ${body}`;
    const n = plan.counts[stage.id];
    ctx.fillText(`${n} ${n === 1 ? "post" : "posts"}`, 844, y);
  });

  // Who planned it, and who to tag
  hairline(ctx, W / 2, 1556, 90);
  ctx.fillStyle = MUTED;
  ctx.font = `500 24px ${body}`;
  spaced(ctx, "PLANNED WITH MUSE METHOD", W / 2, 1614, 6);
  ctx.textAlign = "center";
  ctx.fillStyle = DEEP;
  ctx.font = `italic 400 38px ${display}`;
  ctx.fillText("@musemethod.agency", W / 2, 1668);

  return new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
};
