import { lazy, Suspense, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  Github,
  Linkedin,
  Menu,
  X,
} from "lucide-react";
import {
  LazyMotion,
  domAnimation,
  MotionConfig,
  useReducedMotion,
} from "motion/react";
import * as m from "motion/react-m";
import "@fontsource-variable/geist";
import "./style.css";
import { profile, activities, articles } from "./data/profile";
import { projects } from "./data/projects";
import { Projects } from "./Projects";
import { Skills } from "./Skills";
const Dialog = lazy(() => import("./Dialog"));
const sections = ["Home", "About", "Projects", "Skills", "Contact"];
function Header() {
  const [open, toggle] = useState(false);
  const [active, setActive] = useState("Home");
  useEffect(() => {
    function update() {
      const end =
        scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
      const visible = sections.filter(
        (name) =>
          document.getElementById(name.toLowerCase())!.getBoundingClientRect()
            .top <= 160,
      );
      setActive(end ? "Contact" : visible.at(-1) || "Home");
    }
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          toggle(false);
          document.getElementById("menu")?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
      }}
    >
      <div className="wrap flex items-center justify-between">
        <a
          href="#home"
          aria-label="Srinaath home"
          onClick={() => toggle(false)}
        >
          <img width="39" height="40" src="mark.svg" alt="" />
        </a>
        <button
          id="menu"
          aria-controls="navigation"
          aria-expanded={open}
          aria-label="Menu"
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" className={open ? "open" : ""}>
          {sections.map((name) => (
            <a
              key={name}
              href={"#" + name.toLowerCase()}
              aria-current={active === name ? "location" : undefined}
              onClick={() => toggle(false)}
            >
              {name}
            </a>
          ))}
        </nav>
        <a
          className="outline-btn"
          href={profile.resume || "#contact"}
          onClick={() => toggle(false)}
        >
          {profile.resume ? "Resume" : "Let’s talk"} <ArrowUpRight size={17} />
        </a>
      </div>
    </header>
  );
}
function Socials() {
  return (
    <div className="flex gap-2 items-center">
      <a aria-label="GitHub" href={profile.github}>
        <Github size={22} />
      </a>
      <a aria-label="LinkedIn" href={profile.linkedin}>
        <Linkedin size={22} />
      </a>
    </div>
  );
}
function Hero() {
  const reduced = useReducedMotion();
  return (
    <section
      id="home"
      onPointerMove={(e) => {
        if (!reduced && e.pointerType === "mouse") {
          e.currentTarget.style.setProperty(
            "--turn",
            (e.clientX / innerWidth - 0.65) * 14 + "deg",
          );
        }
      }}
      onPointerLeave={(e) => e.currentTarget.style.removeProperty("--turn")}
    >
      <div className="wrap relative">
        <div className="art">
          <picture>
            <source media="(max-width: 900px)" srcSet="knot-small.webp" />
            <img
              src="knot.webp"
              alt=""
              width="1520"
              height="1520"
              fetchPriority="high"
            />
          </picture>
        </div>
        <m.div
          className="relative"
          initial={{ y: reduced ? 0 : 10 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <div className="status">
            <i />
            Available for internships
          </div>
          <h1>
            {profile.name.split(" ")[0]}
            <br />
            {profile.name.split(" ").slice(1).join(" ")}
            <span>.</span>
          </h1>
          <div className="role">{profile.role}</div>
          <p>Building intelligent software for real-world problems.</p>
          <p className="intro">
            Computer Science undergraduate exploring full-stack development,
            applied machine learning and software engineering.
          </p>
          <div className="actions flex items-center flex-wrap">
            <a className="primary" href="#projects">
              Explore Projects <ArrowDown size={18} />
            </a>
            {profile.resume && (
              <a className="outline-btn" href={profile.resume}>
                View Resume <ArrowUpRight size={16} />
              </a>
            )}
            <Socials />
          </div>
        </m.div>
        <a href="#about" className="scroll">
          <ArrowDown size={16} /> Scroll to explore
        </a>
      </div>
    </section>
  );
}
function Background() {
  return (
    <section className="wrap block-section">
      <h2>Education & activities</h2>
      <div className="timeline">
        <div>
          <time>{profile.years}</time>
          <div>
            <h3>{profile.college}</h3>
            <p>{profile.degree}</p>
          </div>
        </div>
        {activities.map((a) => (
          <div key={a.title}>
            <time>{a.year}</time>
            <div>
              {a.title}
              <p>{a.type}</p>
              {a.certificate && (
                <a
                  className="link"
                  href={"#study/" + encodeURIComponent(a.certificate)}
                >
                  View certificate
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
      {articles.length > 0 && (
        <div>
          <h2>Engineering journal</h2>
          {articles.map((a) => (
            <a key={a.url} href={a.url}>
              {a.title}
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
function detail() {
  const id = location.hash.slice(7);
  if (!location.hash.startsWith("#study/")) return "";
  return (
    projects.find((p) => p.id === id)?.id ||
    activities.find(
      (a) => a.certificate && encodeURIComponent(a.certificate) === id,
    )?.certificate ||
    ""
  );
}
function App() {
  const [id, setId] = useState(detail);
  useEffect(() => {
    const sync = () => setId(detail());
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  function close() {
    history.replaceState(null, "", location.pathname + location.search);
    setId("");
  }
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
        <a className="skip" href="#home">
          Skip navigation
        </a>
        <Header />
        <main>
          <Hero />
          <section className="wrap block-section split" id="about">
            <h2>About me</h2>
            <div>
              <p>{profile.about}</p>
            </div>
          </section>
          <Projects />
          <Skills />
          <Background />
          <section id="contact" className="wrap block-section">
            <h2>
              Let’s talk<span>.</span>
            </h2>
            <p>
              I’m open to software engineering internships, technical
              collaborations and open-source opportunities.
            </p>
            <div className="flex gap-5 flex-wrap">
              <a className="primary" href={profile.linkedin}>
                LinkedIn <ArrowUpRight size={18} />
              </a>
              <a href={profile.github}>
                <Github size={20} />
                GitHub
              </a>
              {profile.email && (
                <a href={"mailto:" + profile.email}>{profile.email}</a>
              )}
            </div>
          </section>
        </main>
        <footer className="wrap flex justify-between items-center">
          {profile.name}
          <a href="#home">
            Back to top <ArrowUp size={16} />
          </a>
        </footer>
        {id && (
          <Suspense>
            <Dialog key={id} id={id} close={close} />
          </Suspense>
        )}
      </LazyMotion>
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
