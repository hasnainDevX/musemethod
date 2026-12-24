// White band between Testimonials and FAQ: the full list of services from the
// guides running slowly across in upright Bodoni (no italics, 24 Dec 2026), with
// open space between each (no dots or marks, 24 Dec 2026). Only the first copy is read by screen
// readers; the second copy makes the loop seamless (see @keyframes marquee).

const services = [
  "Social Media Management",
  "Done-For-You Content",
  "Content Strategy",
  "Brand Strategy",
  "Content Shoots",
  "UGC Photo + Video",
  "Instagram Audits",
  "Consulting Calls",
  "Custom Packages",
];

const Half = ({ hidden }) => (
  <span aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
    {services.map((service) => (
      <span key={service} className="flex items-center whitespace-nowrap">
        <span className="pr-[1.4em]">{service}</span>
      </span>
    ))}
  </span>
);

const ServicesMarquee = () => {
  return (
    <section aria-label="My services" className="relative overflow-hidden bg-white py-6 text-black md:py-10">
      <div className="flex w-max animate-[marquee_120s_linear_infinite] font-display text-[40px] font-semibold leading-none tracking-[-0.01em] motion-reduce:animate-none md:text-[3vw]">
        <Half />
        <Half hidden />
      </div>
    </section>
  );
};

export default ServicesMarquee;
