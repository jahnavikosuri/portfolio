import React, { useState, useEffect, useRef } from "react";
import "./App.css";

const NAV_LINKS = ["About", "Skills", "Projects", "Education", "Contact"];

const SKILLS = [
  { category: "Languages", items: ["C/C++", "Python", "JavaScript"] },
  { category: "Frontend", items: ["React.js", "HTML5", "CSS3", "Bootstrap", "Vite"] },
  { category: "Backend", items: ["Django", "Flask", "FastAPI", "Node.js", "REST APIs"] },
  { category: "Databases", items: ["MySQL", "MongoDB"] },
  { category: "Tools & Tech", items: ["Git", "GitHub", "Docker", "JWT", "WebSockets", "MQTT", "LDAP"] },
  { category: "Cloud & IoT", items: ["Azure Speech", "TLS/SSL", "ESP32", "Raspberry Pi"] },
];

const PROJECTS = [
  {
    id: 1,
    title: "Intelligent Interviewer Feedback Form",
    tag: "Current Project",
    tagColor: "#00ffc8",
    description:
      "A smart web-based system that streamlines the interview evaluation process. Reduces manual effort by enabling interviewers to submit structured feedback quickly and efficiently. Features LLM-powered intelligent processing and secure enterprise-grade authentication.",
    tech: ["Django", "MySQL", "React (Vite)", "REST APIs", "Bootstrap", "LLMs", "JWT", "LDAP"],
    highlights: [
      "LLM-powered candidate evaluation assistance",
      "JWT-based secure authentication",
      "LDAP enterprise integration",
      "Real-time feedback processing",
    ],
    github: null,
    live: null,
  },
  {
    id: 2,
    title: "InsTrans – Telugu to English Subtitle Generator",
    tag: "Internship Project",
    tagColor: "#a78bfa",
    description:
      "Real-time system generating English subtitles from Telugu speech during live streaming. Integrates cutting-edge speech recognition with translation APIs, containerized for production-scale deployment.",
    tech: ["FastAPI", "WebSockets", "Whisper AI", "Azure Speech", "Google Translate API", "Docker"],
    highlights: [
      "Real-time speech-to-subtitle pipeline",
      "Whisper & Azure Speech integration",
      "Dockerized scalable deployment",
      "Low-latency WebSocket delivery",
    ],
    github: null,
    live: null,
  },
  {
    id: 3,
    title: "Real-Time IoT Communication Framework",
    tag: "Academic – NIT Warangal",
    tagColor: "#38bdf8",
    description:
      "Multi-board IoT system integrating ESP32, MSP430, BeagleBone, and Raspberry Pi for real-time environmental monitoring. Built with secure TLS-based data transmission and a live alerting dashboard.",
    tech: ["MQTT", "WebSockets", "TLS/SSL", "ESP32", "Raspberry Pi", "BeagleBone", "MSP430"],
    highlights: [
      "Multi-board heterogeneous IoT network",
      "Secure TLS-encrypted transmission",
      "Live monitoring dashboard with alerts",
      "Optimized low-latency communication",
    ],
    github: null,
    live: null,
  },
];

const EDUCATION = [
  {
    degree: "B.Tech in Computer Science Engineering",
    institution: "Bhimavaram Institute of Engineering and Technology",
    location: "Bhimavaram, AP",
    year: "2022 – 2026",
    score: "CGPA: 7.3",
    icon: "🎓",
  },
  {
    degree: "Senior Secondary Education (MPC)",
    institution: "Sri Karthikeya Junior College",
    location: "Bhimavaram, AP",
    year: "2020 – 2022",
    score: "85%",
    icon: "📘",
  },
  {
    degree: "Secondary Education",
    institution: "Sarada English Medium High School",
    location: "Andhra Pradesh",
    year: "2019 – 2020",
    score: "97%",
    icon: "🏫",
  },
];

const ACHIEVEMENTS = [
  { icon: "🏆", text: "1st Place – Smart India Internal Hackathon (500+ participants)" },
  { icon: "💡", text: "Lead Developer – Smart India Internal Hackathon: Led AI-based solution team" },
  { icon: "🎤", text: "Head Coordinator – Annual Technical Fest, BIET" },
  { icon: "👥", text: "Student Lead – Peer Coding Initiative" },
];

function useInView(options = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setInView(true);
    }, { threshold: 0.15, ...options });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function Navbar({ active }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav className={`navbar${scrolled ? " navbar--scrolled" : ""}`}>
      <div className="navbar__logo">
        <span className="logo-bracket">&lt;</span>JKS<span className="logo-bracket">/&gt;</span>
      </div>
      <button className="navbar__hamburger" onClick={() => setMenuOpen(o => !o)} aria-label="menu">
        <span className={menuOpen ? "bar bar--open" : "bar"}></span>
        <span className={menuOpen ? "bar bar--open" : "bar"}></span>
        <span className={menuOpen ? "bar bar--open" : "bar"}></span>
      </button>
      <ul className={`navbar__links${menuOpen ? " navbar__links--open" : ""}`}>
        {NAV_LINKS.map((l) => (
          <li key={l}>
            <a
              href={`#${l.toLowerCase()}`}
              className={active === l.toLowerCase() ? "active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              {l}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Hero() {
  const [typed, setTyped] = useState("");
  const roles = ["Full Stack Developer", "IoT Systems Builder", "Problem Solver", "CS Engineer"];
  const roleIdx = useRef(0);
  const charIdx = useRef(0);
  const deleting = useRef(false);

  useEffect(() => {
    let timeout;
    const type = () => {
      const current = roles[roleIdx.current];
      if (!deleting.current) {
        setTyped(current.slice(0, charIdx.current + 1));
        charIdx.current++;
        if (charIdx.current === current.length) {
          deleting.current = true;
          timeout = setTimeout(type, 1800);
          return;
        }
      } else {
        setTyped(current.slice(0, charIdx.current - 1));
        charIdx.current--;
        if (charIdx.current === 0) {
          deleting.current = false;
          roleIdx.current = (roleIdx.current + 1) % roles.length;
        }
      }
      timeout = setTimeout(type, deleting.current ? 55 : 85);
    };
    timeout = setTimeout(type, 500);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section className="hero" id="about">
      <div className="hero__bg">
        <div className="hero__grid"></div>
        <div className="hero__orb hero__orb--1"></div>
        <div className="hero__orb hero__orb--2"></div>
        <div className="hero__orb hero__orb--3"></div>
      </div>
      <div className="hero__content">
        <div className="hero__badge">
          <span className="badge-dot"></span>
          Available for opportunities
        </div>
        <h1 className="hero__name">
          Kosuri<br />
          <span className="hero__name--accent">Jahnavi Srilekha</span>
        </h1>
        <div className="hero__role">
          <span className="role-prefix">{"// "}</span>
          <span className="role-typed">{typed}</span>
          <span className="cursor">|</span>
        </div>
        <p className="hero__bio">
          Computer Science Engineering undergraduate with expertise in <strong>full-stack web development</strong> and
          <strong> IoT-based real-time systems</strong>. Building scalable software solutions with REST APIs,
          WebSockets, and cloud integrations.
        </p>
        <div className="hero__actions">
          <a href="#projects" className="btn btn--primary">View Projects</a>
          <a href="#contact" className="btn btn--ghost">Get In Touch</a>
          <a
            href="mailto:jahnavisrilekhakosuri@gmail.com"
            className="btn btn--outline"
            target="_blank"
            rel="noreferrer"
          >
            Download Resume ↗
          </a>
        </div>
        <div className="hero__stats">
          <div className="stat"><span className="stat__num">3+</span><span className="stat__label">Projects</span></div>
          <div className="stat__divider"></div>
          <div className="stat"><span className="stat__num">7+</span><span className="stat__label">Technologies</span></div>
          <div className="stat__divider"></div>
          <div className="stat"><span className="stat__num">1st</span><span className="stat__label">Hackathon</span></div>
        </div>
      </div>
      <div className="hero__scroll-hint">
        <span>scroll</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  );
}

function Skills() {
  const [ref, inView] = useInView();
  return (
    <section className="section skills" id="skills" ref={ref}>
      <div className="section__inner">
        <div className={`section__header${inView ? " animate-in" : ""}`}>
          <span className="section__tag">02 / expertise</span>
          <h2 className="section__title">Technical Skills</h2>
        </div>
        <div className="skills__grid">
          {SKILLS.map((group, i) => (
            <div
              key={group.category}
              className={`skill-card${inView ? " animate-in" : ""}`}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <h3 className="skill-card__category">{group.category}</h3>
              <div className="skill-card__items">
                {group.items.map((item) => (
                  <span key={item} className="skill-pill">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className={`achievements${inView ? " animate-in" : ""}`} style={{ animationDelay: "0.5s" }}>
          <h3 className="achievements__title">Achievements & Leadership</h3>
          <div className="achievements__grid">
            {ACHIEVEMENTS.map((a, i) => (
              <div key={i} className="achievement-item">
                <span className="achievement-icon">{a.icon}</span>
                <span className="achievement-text">{a.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const [ref, inView] = useInView();
  const [active, setActive] = useState(0);
  return (
    <section className="section projects" id="projects" ref={ref}>
      <div className="section__inner">
        <div className={`section__header${inView ? " animate-in" : ""}`}>
          <span className="section__tag">03 / work</span>
          <h2 className="section__title">Projects</h2>
        </div>
        <div className="projects__tabs">
          {PROJECTS.map((p, i) => (
            <button
              key={p.id}
              className={`project-tab${active === i ? " project-tab--active" : ""}`}
              onClick={() => setActive(i)}
            >
              {p.title.split(" ").slice(0, 2).join(" ")}...
            </button>
          ))}
        </div>
        {PROJECTS.map((project, i) => (
          <div
            key={project.id}
            className={`project-card${active === i ? " project-card--visible" : " project-card--hidden"}${inView ? " animate-in" : ""}`}
          >
            <div className="project-card__header">
              <div>
                <span className="project-tag" style={{ background: project.tagColor + "22", color: project.tagColor, borderColor: project.tagColor + "44" }}>
                  {project.tag}
                </span>
                <h3 className="project-card__title">{project.title}</h3>
              </div>
              <div className="project-card__links">
                {project.github && <a href={project.github} className="project-link" target="_blank" rel="noreferrer">GitHub ↗</a>}
                {project.live && <a href={project.live} className="project-link project-link--live" target="_blank" rel="noreferrer">Live ↗</a>}
              </div>
            </div>
            <p className="project-card__desc">{project.description}</p>
            <div className="project-card__highlights">
              {project.highlights.map((h, idx) => (
                <div key={idx} className="project-highlight">
                  <span className="highlight-dot"></span>
                  {h}
                </div>
              ))}
            </div>
            <div className="project-card__tech">
              {project.tech.map((t) => (
                <span key={t} className="tech-pill">{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Education() {
  const [ref, inView] = useInView();
  return (
    <section className="section education" id="education" ref={ref}>
      <div className="section__inner">
        <div className={`section__header${inView ? " animate-in" : ""}`}>
          <span className="section__tag">04 / background</span>
          <h2 className="section__title">Education</h2>
        </div>
        <div className="edu__timeline">
          {EDUCATION.map((e, i) => (
            <div
              key={i}
              className={`edu-card${inView ? " animate-in" : ""}`}
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              <div className="edu-card__icon">{e.icon}</div>
              <div className="edu-card__content">
                <div className="edu-card__top">
                  <h3 className="edu-card__degree">{e.degree}</h3>
                  <span className="edu-card__score">{e.score}</span>
                </div>
                <p className="edu-card__institution">{e.institution}</p>
                <div className="edu-card__meta">
                  <span className="edu-meta-item">📍 {e.location}</span>
                  <span className="edu-meta-item">📅 {e.year}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className={`experience-card${inView ? " animate-in" : ""}`} style={{ animationDelay: "0.4s" }}>
          <div className="exp-header">
            <h3 className="exp-title">Work Experience</h3>
            <span className="exp-badge">Internship</span>
          </div>
          <div className="exp-content">
            <h4 className="exp-role">Full Stack Web Developer Intern</h4>
            <p className="exp-company">BlackBucks Engineers</p>
            <ul className="exp-list">
              <li>Contributed to design and development of full-stack web applications using modern frameworks</li>
              <li>Improved user experience and system performance through collaborative development</li>
              <li>Assisted in debugging, testing, and deploying applications to streamline workflows</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [ref, inView] = useInView();
  const [copied, setCopied] = useState(false);
  const email = "jahnavisrilekhakosuri@gmail.com";

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="section contact" id="contact" ref={ref}>
      <div className="section__inner">
        <div className={`section__header${inView ? " animate-in" : ""}`}>
          <span className="section__tag">05 / connect</span>
          <h2 className="section__title">Get In Touch</h2>
        </div>
        <div className={`contact__wrapper${inView ? " animate-in" : ""}`}>
          <div className="contact__left">
            <p className="contact__intro">
              I'm currently open to <strong>internship opportunities</strong> and
              <strong> full-time roles</strong>. Whether you have a project idea, an opportunity, or just want to connect — my inbox is always open!
            </p>
            <div className="contact__links">
              <a href={`mailto:${email}`} className="contact-item">
                <span className="contact-item__icon">✉️</span>
                <div>
                  <span className="contact-item__label">Email</span>
                  <span className="contact-item__value">{email}</span>
                </div>
                <span className="contact-item__arrow">→</span>
              </a>
              <a
                href="https://www.linkedin.com/in/jahnavi-srilekha-kosuri"
                target="_blank"
                rel="noreferrer"
                className="contact-item"
              >
                <span className="contact-item__icon">💼</span>
                <div>
                  <span className="contact-item__label">LinkedIn</span>
                  <span className="contact-item__value">jahnavi-srilekha-kosuri</span>
                </div>
                <span className="contact-item__arrow">→</span>
              </a>
              <button className="contact-item contact-item--copy" onClick={copyEmail}>
                <span className="contact-item__icon">📋</span>
                <div>
                  <span className="contact-item__label">Copy Email</span>
                  <span className="contact-item__value">{copied ? "Copied! ✓" : "Click to copy"}</span>
                </div>
              </button>
            </div>
          </div>
          <div className="contact__right">
            <div className="contact__card">
              <div className="contact-card__header">
                <span className="card-dot card-dot--red"></span>
                <span className="card-dot card-dot--yellow"></span>
                <span className="card-dot card-dot--green"></span>
              </div>
              <div className="contact-card__code">
                <span className="code-line"><span className="code-key">const</span> developer = {"{"}</span>
                <span className="code-line code-indent"><span className="code-key">name</span>: <span className="code-str">"Jahnavi Srilekha"</span>,</span>
                <span className="code-line code-indent"><span className="code-key">role</span>: <span className="code-str">"Full Stack Developer"</span>,</span>
                <span className="code-line code-indent"><span className="code-key">location</span>: <span className="code-str">"Bhimavaram, AP"</span>,</span>
                <span className="code-line code-indent"><span className="code-key">status</span>: <span className="code-green">"Open to work"</span>,</span>
                <span className="code-line code-indent"><span className="code-key">passion</span>: <span className="code-str">"Building scalable systems"</span>,</span>
                <span className="code-line">{"}"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <footer className="footer">
        <p>Designed & Built by <strong>Kosuri Jahnavi Srilekha</strong> · {new Date().getFullYear()}</p>
        <p className="footer__sub">Built with React.js · Deployed on GitHub Pages</p>
      </footer>
    </section>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id); });
      },
      { threshold: 0.4 }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <div className="app">
      <Navbar active={activeSection} />
      <Hero />
      <Skills />
      <Projects />
      <Education />
      <Contact />
    </div>
  );
}