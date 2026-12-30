import { Github, ArrowUpRight, ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { projects } from "./data/projects";
export function Projects() {
  return (
    <section className="wrap block-section" id="projects">
      <h2>Featured projects</h2>
      {projects.map((p) => (
        <article key={p.id} className="project">
          <Reveal className="project-layout split">
            <a
              className="shot"
              href={"#study/" + p.id}
              aria-label={`Read the ${p.title} case study`}
            >
              <img
                width={p.id === "floor" ? 960 : 1440}
                height={p.id === "floor" ? 762 : 950}
                loading="lazy"
                src={p.id + ".webp"}
                alt={p.alt}
              />
            </a>
            <div>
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
            </div>
          </Reveal>
        </article>
      ))}
    </section>
  );
}
