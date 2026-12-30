import { useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { faGithub, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { profile } from "./data/profile";

function Socials() {
  return (
    <div className="socials">
      {[
        { name: "GitHub", href: profile.github, brand: faGithub },
        { name: "LinkedIn", href: profile.linkedin, brand: faLinkedinIn },
      ].map(({ name, href, brand }) => {
        const [width, height, , , path] = brand.icon;
        return (
          <a key={name} href={href} aria-label={name}>
            <svg
              aria-hidden="true"
              viewBox={`0 0 ${width} ${height}`}
              fill="currentColor"
            >
              <path d={String(path)} />
            </svg>
          </a>
        );
      })}
    </div>
  );
}

export function Hero() {
  const [portraitLoaded, setPortraitLoaded] = useState(false);
  const [first, ...rest] = profile.name.split(" ");
  return (
    <section id="home" aria-labelledby="name">
      <picture className="portrait">
        <source media="(max-width: 740px)" srcSet="portrait-small.webp" />
        <img
          className={portraitLoaded ? "portrait-loaded" : undefined}
          src="portrait.webp"
          width="1122"
          height="1402"
          alt=""
          fetchPriority="high"
          onLoad={() => setPortraitLoaded(true)}
        />
      </picture>
      <div className="hero-copy">
        <h1 id="name" aria-label={profile.name}>
          <span>{first}</span>
          <span>
            {rest.join(" ")}
            <em>.</em>
          </span>
        </h1>
        <div className="role">{profile.role}</div>
        <p>{profile.tagline}</p>
        <div className="actions">
          <Socials />
          {profile.resume && (
            <a className="link" href={profile.resume}>
              View Resume <ArrowUpRight size={17} />
            </a>
          )}
        </div>
      </div>
      <a href="#about" className="scroll">
        <ArrowDown aria-hidden="true" /> Scroll to explore
      </a>
    </section>
  );
}
