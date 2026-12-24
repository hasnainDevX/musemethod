// A plain wrapper. It used to fade sections up as they scrolled into view;
// that was removed on 24 Dec 2026 (fading sections are one of the AI-slop
// signs in DESIGN-RULES.md), so content is simply there. Kept so the
// sections that wrap their blocks in it need no other change.
const Reveal = ({ as: Tag = "div", className = "", children }) => (
  <Tag className={className || undefined}>{children}</Tag>
);

export default Reveal;
