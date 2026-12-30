import { useState } from "react";
import { Reveal } from "./Reveal";
import { skills } from "./data/skills";
export function Skills() {
  const [active, setActive] = useState(0);
  const group = skills[active];
  return (
    <section id="skills" className="wrap block-section">
      <h2>Skills</h2>
      <Reveal className="split">
        <div>
          {skills.map(({ name, items }, i) => (
            <button
              key={name}
              className="skill"
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setActive(i);
              }}
            >
              <strong>{name}</strong>
              <span>{items.join("  ·  ")}</span>
            </button>
          ))}
        </div>
        <div aria-hidden className="orbit">
          <b key={group.name}>{group.focus}</b>
          {group.items.map((item, i) => {
            const angle = (i * 2 * Math.PI) / group.items.length - Math.PI / 2;
            return (
              <div key={item} style={{ transform: `rotate(${angle}rad)` }}>
                <span style={{ transform: `rotate(${-angle}rad)` }}>
                  {item}
                </span>
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
