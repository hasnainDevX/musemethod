import Link from "next/link";

// The one button style for the whole site (from the hero's "Work with us"):
// cream box, thin border, small Montserrat caps. Width follows the label
// unless a className sets it. `tone="dark"` gives a cream border for use on
// dark photos and oxblood.
const Button = ({ href, children, tone = "light", className = "", ...rest }) => {
  const border = tone === "dark" ? "border-light" : "border-dark";
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 border ${border} bg-light px-10 py-3 font-body text-[11px] font-medium uppercase tracking-wider text-dark transition-colors duration-300 hover:border-deep hover:bg-deep hover:text-light motion-reduce:transition-none ${className}`}
      {...rest}
    >
      {children}
    </Link>
  );
};

export default Button;
