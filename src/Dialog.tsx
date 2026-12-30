import { useLayoutEffect, useRef } from "react";
import { X } from "lucide-react";
import { projects } from "./data/projects";
import { activities } from "./data/profile";
export default function Dialog({
  id,
  close,
}: {
  id: string;
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const project = projects.find((p) => p.id === id);
  const award = activities.find((a) => a.certificate === id);
  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="detail-title"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
    >
      <button className="close" aria-label="Close" onClick={close}>
        <X />
      </button>
      <article>
        <small>{project ? "Case study" : "Certificate"}</small>
        <h2 id="detail-title">{project?.title || award?.title}</h2>
        {project && (
          <>
            <p>{project.description}</p>
            <img
              src={project.image}
              alt={project.alt}
              width={project.imageWidth}
              height={project.imageHeight}
            />
            {project.study.map(([title, text]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
            <a className="link" href={project.repo}>
              View source ↗
            </a>
          </>
        )}
        {award && (
          <>
            <iframe title={award.title} src={award.certificate} />
            <a href={award.certificate}>Open original</a>
          </>
        )}
      </article>
    </dialog>
  );
}
