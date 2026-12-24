// Hairline column grid, like Lashed by Tash's footer (measured: 1px lines at
// 5.5% opacity), now darker and tighter at his request (24 Dec 2026):
// black at 8%, 20 columns from md up, 7 on phones. Put it first inside a `relative isolate` section: it sits behind the
// content at -z-10.
const LINES =
  "repeating-linear-gradient(90deg, transparent 0, transparent calc(var(--col) - 1px), rgb(0 0 0 / 0.08) calc(var(--col) - 1px), rgb(0 0 0 / 0.08) var(--col))";

const GridLines = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 -z-10 [--col:14.2857%] md:[--col:5%]"
    style={{ backgroundImage: LINES }}
  />
);

export default GridLines;
