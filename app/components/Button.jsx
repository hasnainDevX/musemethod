import Link from "next/link";

// The one button style for the whole site (from the hero's "Work with us"):
// cream box, thin border, small Montserrat caps. Width follows the label
// unless a className sets it. `tone="dark"` gives a cream border for use on
// dark photos and oxblood. `tone="fill"` is a solid oxblood box with cream
// caps, as on Occasions by Nicole's about page.
const TONES = {
  light: "border-dark bg-light text-dark hover:border-deep hover:bg-deep hover:text-light",
  dark: "border-light bg-light text-dark hover:border-deep hover:bg-deep hover:text-light",
  fill: "border-deep bg-deep text-light hover:border-dark hover:bg-dark",
};

const Button = ({ href, children, tone = "light", className = "", ...rest }) => {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 border px-10 py-3 font-body text-[11px] font-medium uppercase tracking-wider transition-colors duration-300 motion-reduce:transition-none ${TONES[tone]} ${className}`}
      {...rest}
    >
      {children}
    </Link>
  );
};

export default Button;
