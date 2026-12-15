import Image from "next/image";
import pouch from "../../assets/work/leather-pouch-sunlight.jpg";
import shampoo from "../../assets/work/palo-santo-shampoo.jpg";

// Projects 02 and 03, laid out like Just Psalm's (measured at 1366px): two
// columns, the left with a 450x377 photo, the right with a 360px photo set
// about 100px lower; each with a small italic number, a 40px hairline-serif
// name, a short paragraph and an underlined caps link. Then a long hairline
// and "(more projects landing soon)" in italic script (theirs is handwritten;
// ours is Bodoni italic).
//
// PLACEHOLDERS: replace the [bracketed] text and photos with real client
// projects before launch.

const INSTAGRAM = "https://www.instagram.com/musemethod.agency/";

const projects = [
  {
    number: "02",
    name: "[Client name]",
    body: "[What we did for them in a sentence or two: e.g. a month of graphics, captions and community-focused posting.]",
    photo: pouch,
    alt: "[Client photo] A leather pouch and a beaded bracelet in a stripe of sunlight",
    frame: "aspect-[450/377] lg:w-[450px]",
    column: "",
  },
  {
    number: "03",
    name: "[Client name]",
    body: "[What we did for them in a sentence or two: e.g. a content shoot and a strategy their team now posts from.]",
    photo: shampoo,
    alt: "[Client photo] A hand holding a coral shampoo tube against a linen curtain",
    frame: "aspect-[360/356] lg:w-[360px]",
    column: "lg:mt-[100px]",
  },
];

const MoreProjects = () => {
  return (
    <section aria-label="More projects" className="bg-light px-5 pb-20 text-dark lg:pb-[100px]">
      <ul className="mx-auto grid max-w-[1050px] gap-16 md:grid-cols-2 md:gap-x-12 lg:gap-x-[142px]">
        {projects.map((project) => (
          <li key={project.number} className={project.column}>
            <p className="font-hairline text-[18px] font-light italic leading-none text-dark-muted">
              {project.number}
            </p>
            <div className={`relative mt-4 w-full overflow-hidden bg-dark ${project.frame}`}>
              <Image
                src={project.photo}
                alt={project.alt}
                fill
                sizes="(min-width: 1024px) 450px, (min-width: 768px) 45vw, 90vw"
                className="object-cover"
              />
            </div>
            <h3 className="mt-6 font-hairline text-[34px] font-extralight leading-[1.15] lg:text-[40px]">
              {project.name}
            </h3>
            <p className="mt-3 max-w-[410px] font-body text-[15px] font-light leading-[1.5] lg:text-[17px]">
              {project.body}
            </p>
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block border-b border-dark pb-2 font-body text-[11px] font-normal uppercase tracking-[0.2em] transition-colors duration-300 hover:border-gold hover:text-gold motion-reduce:transition-none lg:text-[12px]"
            >
              See how it came together →
            </a>
          </li>
        ))}
      </ul>

      <div className="mx-auto mt-20 max-w-[875px] border-t border-dark/40 pt-8 text-center lg:mt-[110px]">
        <p className="font-display text-[24px] font-normal italic leading-none lg:text-[30px]">
          (more projects landing soon)
        </p>
      </div>
    </section>
  );
};

export default MoreProjects;
