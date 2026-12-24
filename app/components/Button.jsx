import Link from "next/link";

// The one button style for the whole site: a solid brand oxblood box with
// cream small Montserrat caps, turning dark brown on hover. Width follows
// the label unless a className sets it. `tone="dark"` adds a cream border
// for dark photos and oxblood bands (where the oxblood box would vanish),
// and turns cream on hover. `tone="fill"` is the same as the default. Without an href it is a
// real <button> (type="button" unless given, e.g. "submit" in a form).
const DEFAULT = "border-deep bg-deep text-white hover:border-dark hover:bg-dark";
const TONES = {
  light: DEFAULT,
  fill: DEFAULT,
  dark: "border-light bg-deep text-white hover:bg-light hover:text-black",
};

const Button = ({ href, children, tone = "light", className = "", type = "button", ...rest }) => {
  const classes = `inline-flex cursor-pointer items-center justify-center gap-2 border px-10 py-3 font-body text-[11px] font-medium uppercase tracking-wider transition-colors duration-300 motion-reduce:transition-none ${TONES[tone]} ${className}`;
  if (!href) {
    return (
      <button type={type} className={classes} {...rest}>
        {children}
      </button>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
};

export default Button;
