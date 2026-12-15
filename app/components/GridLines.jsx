// Hairline column grid, like Lashed by Tash's footer (measured: 1px lines at
// 5.5% opacity), set a little tighter than theirs at the client's request:
// 14 columns from md up (theirs is 12), 5 on phones. Put it first inside a `relative isolate` section: it sits behind the
// content at -z-10.
const LINES =
  "repeating-linear-gradient(90deg, transparent 0, transparent calc(var(--col) - 1px), rgb(54 32 23 / 0.055) calc(var(--col) - 1px), rgb(54 32 23 / 0.055) var(--col))";

const GridLines = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 -z-10 [--col:20%] md:[--col:7.1429%]"
    style={{ backgroundImage: LINES }}
  />
);

export default GridLines;
