// White band between Testimonials and FAQ: the full list of services from the
// guides running slowly across in Bodoni, alternating roman and italic, with a
// small gold diamond between each. Only the first copy is read by screen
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
    {services.map((service, i) => (
      <span key={service} className="flex items-center whitespace-nowrap">
        <span className={i % 2 ? "italic" : ""}>{service}</span>
        <span
          aria-hidden="true"
          className="mx-[0.55em] inline-block size-[0.13em] rotate-45 bg-gold"
        />
      </span>
    ))}
  </span>
);

const ServicesMarquee = () => {
  return (
    <section aria-label="Our services" className="relative overflow-hidden bg-white py-6 text-dark section-shadow md:py-10">
      <div className="flex w-max animate-[marquee_120s_linear_infinite] font-display text-[40px] font-normal leading-none tracking-[-0.01em] motion-reduce:animate-none md:text-[3vw]">
        <Half />
        <Half hidden />
      </div>
    </section>
  );
};

export default ServicesMarquee;
