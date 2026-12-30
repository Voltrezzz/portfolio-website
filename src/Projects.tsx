import { Github, ArrowUpRight, ArrowRight } from "lucide-react";
import { useReducedMotion, type Variants } from "motion/react";
import * as m from "motion/react-m";
import { projects } from "./data/projects";

const previewEntrance: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const copyEntrance: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay: 0.14, duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Projects() {
  const reducedMotion = useReducedMotion();
  return (
    <section className="wrap block-section" id="projects">
      <h2>Featured projects</h2>
      {projects.map((p) => (
        <article key={p.id} className="project">
          <m.div
            className="project-layout split"
            initial={reducedMotion ? false : "hidden"}
            whileInView={reducedMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.15 }}
          >
            <m.a
              className="shot"
              variants={previewEntrance}
              href={"#study/" + p.id}
              aria-label={`Read the ${p.title} case study`}
            >
              <img
                width={p.imageWidth}
                height={p.imageHeight}
                loading="lazy"
                src={p.id + ".webp"}
                alt={p.alt}
              />
            </m.a>
            <m.div className="project-copy" variants={copyEntrance}>
              <small>{p.status}</small>
              <h3>{p.title}</h3>
              <strong>{p.summary}</strong>
              <p>{p.description}</p>
              <ul className="flex flex-wrap gap-2">
                {p.stack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="links flex flex-wrap items-center gap-x-5">
                <a className="link" href={"#study/" + p.id}>
                  Case study <ArrowRight size={16} />
                </a>
                {p.demo && (
                  <a href={p.demo}>
                    Live demo <ArrowUpRight size={16} />
                  </a>
                )}
                <a href={p.repo}>
                  <Github size={16} /> GitHub
                </a>
              </div>
            </m.div>
          </m.div>
        </article>
      ))}
    </section>
  );
}
