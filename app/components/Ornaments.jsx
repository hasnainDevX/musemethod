// Hand-drawn gold line illustration, in the same thin-stroke style as the
// swash in WhyItMatters. Used sparingly. All decorative: aria-hidden, no pointer events.
// Size and position them with className; colour follows currentColor
// (default text-gold).

// Almond leaf from a point on the stem: base -> tip, bulging both sides, with
// a short midrib. Angles in degrees, 0 = pointing right.
const leaf = (x, y, angle, length, width) => {
  const a = (angle * Math.PI) / 180;
  const tx = x + Math.cos(a) * length;
  const ty = y + Math.sin(a) * length;
  const mx = (x + tx) / 2;
  const my = (y + ty) / 2;
  const px = -Math.sin(a) * width;
  const py = Math.cos(a) * width;
  const f = (n) => n.toFixed(1);
  return {
    outline: `M${f(x)} ${f(y)} Q${f(mx + px)} ${f(my + py)} ${f(tx)} ${f(ty)} Q${f(mx - px * 0.8)} ${f(my - py * 0.8)} ${f(x)} ${f(y)}`,
    rib: `M${f(x)} ${f(y)} L${f(x + (tx - x) * 0.72)} ${f(y + (ty - y) * 0.72)}`,
  };
};

// Leaves along the sprig stem: [x, y, angle, length, width]
const SPRIG_LEAVES = [
  [61, 262, 205, 44, 11],
  [60, 236, -28, 48, 12],
  [66, 198, 200, 46, 12],
  [64, 168, -35, 44, 11],
  [65, 132, 208, 40, 10],
  [64, 104, -42, 38, 10],
  [66, 72, 215, 32, 8],
  [68, 50, -55, 28, 7],
].map(([x, y, a, l, w]) => leaf(x, y, a, l, w));

export const Sprig = ({ className = "" }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 130 300"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.1"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`pointer-events-none text-gold ${className}`}
  >
    <path d="M57 296 C52 246 70 200 64 150 S63 72 72 22" />
    <path d="M72 22 C70 15 75 9 79 12 C83 15 78 22 72 22" />
    {SPRIG_LEAVES.map((l, i) => (
      <g key={i}>
        <path d={l.outline} />
        <path d={l.rib} strokeWidth="0.7" />
      </g>
    ))}
  </svg>
);

// A long olive branch arching up and to the right from its bottom left
// corner, for the empty corners of a wide plain band. The stem is one curve;
// the leaves sit along it by turns, shorter towards the tip.
const STEM = [[8, 416], [40, 270], [120, 140], [262, 62]];
const along = (t) => {
  const u = 1 - t;
  const [a, b, c, d] = STEM;
  const at = (k) => u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k];
  const slope = (k) => u * u * (b[k] - a[k]) + 2 * u * t * (c[k] - b[k]) + t * t * (d[k] - c[k]);
  return { x: at(0), y: at(1), angle: (Math.atan2(slope(1), slope(0)) * 180) / Math.PI };
};
const BRANCH_LEAVES = Array.from({ length: 13 }, (_, i) => {
  const t = 0.14 + i * 0.067;
  const { x, y, angle } = along(t);
  const length = 72 - i * 2.8;
  return leaf(x, y, angle + (i % 2 ? 44 : -44), length, length * 0.2);
}).concat(leaf(262, 62, along(1).angle, 40, 8));

export const Branch = ({ className = "" }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 310 420"
    fill="none"
    stroke="currentColor"
    strokeWidth="1"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`pointer-events-none overflow-visible text-gold [&_path]:[vector-effect:non-scaling-stroke] ${className}`}
  >
    <path d={`M${STEM[0]} C${STEM.slice(1).join(" ")}`} />
    {BRANCH_LEAVES.map((l, i) => (
      <g key={i}>
        <path d={l.outline} />
        <path d={l.rib} strokeWidth="0.7" />
      </g>
    ))}
  </svg>
);
