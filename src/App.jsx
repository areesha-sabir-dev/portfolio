import { useEffect, useRef, useState } from "react";
import { profile, projects, experience, certificates, education } from "./data.js";
import { tech } from "./tech.js";
import { Laptop, Orb, WorkIcon } from "./Art.jsx";
import Globe from "./Globe.jsx";
import { colour } from "./code.js";

const YEAR = new Date().getFullYear();
const rupees = (n) => `Rs ${n.toLocaleString("en-PK")}`;

const Out = ({ href, className, children }) => (
  <a className={className} href={href} target="_blank" rel="noreferrer">{children}</a>
);

const Nav = ({ onContact }) => (
  <nav className="nav" aria-label="Main">
    <a className="nav__logo" href="#top" aria-label="Back to top">AS</a>
    <a href="#experience">Experience</a>
    <a className="nav__wide" href="#certificates">Certificates</a>
    <a href="#skills">Skills</a>
    <a href="#projects">Projects</a>
    <button type="button" onClick={onContact}>Contact</button>
  </nav>
);

/* Types each role out, waits, deletes it and types the next one */
const ROLES = ["Full-Stack Developer", "MERN Stack Developer"];

function Typed() {
  const [text, setText] = useState(ROLES[0]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let role = 0, length = ROLES[0].length, adding = false, timer;
    const tick = () => {
      length += adding ? 1 : -1;
      setText(ROLES[role].slice(0, length));
      let wait = adding ? 75 : 35;
      if (adding && length === ROLES[role].length) [adding, wait] = [false, 2600];
      else if (!adding && length === 0) [adding, role, wait] = [true, (role + 1) % ROLES.length, 300];
      timer = setTimeout(tick, wait);
    };
    timer = setTimeout(tick, 2600);
    return () => clearTimeout(timer);
  }, []);
  return (
    <h2 className="typed">
      <span className="sr-only">I'm a {ROLES[0]}.</span>
      <span aria-hidden="true">I'm a {text}<i className="caret" /></span>
    </h2>
  );
}

function Hero() {
  return (
    <header className="hero wrap" id="top">
      <div className="hero__top">
        <div className="hero__art">
          <Globe />
          <Laptop />
        </div>
        <div>
          <h1 className="hello">
            <svg viewBox="0 0 120 60" aria-hidden="true"><path d="M116 12C70-4 26 8 12 50M4 38l8 13 12-9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            Hello! I am <span>{profile.name}</span>
          </h1>
          <p className="hero__pre">A developer who</p>
          <p className="hero__line">
            Builds web apps front to{" "}
            <span className="nowrap"><span className="ring">back
              <svg viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true"><path d="M150 9C92-2 8 8 5 42c-3 30 60 36 108 33 52-3 86-18 83-41C193 12 128 3 62 14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" /></svg>
            </span>...</span>
          </p>
          <p className="hero__why">The pages people see, the API behind them, and the database underneath.</p>
        </div>
      </div>
      <Typed />
      <p className="hero__now">Based in Lahore and looking for an <b>{profile.seeking}</b> role.</p>
      <p className="hero__about">
        I build web apps with React, Node.js and MongoDB. Two of them are live: a point of sale that does a
        restaurant's accounting, and an online plant shop. I'm a Computer Science graduate from Hajvery University.
      </p>
      <p className="actions">
        <a className="btn" href="#projects">See the projects</a>
        <a className="btn btn--line" href={profile.cv} download>Download CV</a>
        <Out className="btn btn--line" href={profile.github}>GitHub</Out>
        <Out className="btn btn--line" href={profile.linkedin}>LinkedIn</Out>
      </p>
    </header>
  );
}

function Experience({ onJob }) {
  return (
    <section className="wrap band" id="experience">
      <h2>Work Experience</h2>
      <ul className="cards">
        {experience.map((job) => (
          <li className="card" key={job.role}>
            <WorkIcon shape={job.icon} />
            <div>
              <h3>{job.role}</h3>
              <p>{job.org}</p>
              <p className="card__date">{job.dates}</p>
              <button type="button" className="more" onClick={() => onJob(job)}>Learn more</button>
            </div>
          </li>
        ))}
      </ul>
      <p className="degree">
        <b>{education.degree}</b> <span>{education.school}</span> <strong>CGPA 3.6</strong>
      </p>
    </section>
  );
}

function Certificates({ onZoom }) {
  return (
    <section className="wrap band certs" id="certificates">
      <h2>Certificates</h2>
      <p className="lead">Letters from both internships, my course and the conference. Open one to read it.</p>
      <ul>
        {certificates.map((c) => (
          <li key={c.title}>
            <button type="button" className="cert" onClick={() => onZoom(c)}>
              <img src={c.src} alt="" />
              <b>{c.title}</b>
              <span>{c.by}</span>
              <span className="cert__date">{c.date}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Skills() {
  return (
    <section className="band skills" id="skills">
      <div className="wrap">
        <h2>I'm looking to join a <em>team</em> that builds for the web</h2>
        <p className="lead">These are the tools I work with.</p>
        <ul className="tools">
          {tech.map((t) => (
            <li key={t.name}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {t.path ? <path d={t.path} fill={t.colour} /> : <path d={t.line} fill="none" stroke="#c9a8ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />}
              </svg>
              {t.name}
            </li>
          ))}
        </ul>
      </div>
      <Orb />
    </section>
  );
}

/* A browser window with a row of named screens above it */
function Screens({ project, onZoom }) {
  const [active, setActive] = useState(0);
  const shot = project.shots[active];
  return (
    <div className="screens">
      <div className="tabs" role="group" aria-label={`Screens of ${project.name}`}>
        {project.shots.map((s, i) => (
          <button type="button" key={s.label} aria-pressed={i === active} onClick={() => setActive(i)}>{s.label}</button>
        ))}
      </div>
      <button type="button" className="window" onClick={() => onZoom(shot)} aria-label={`Enlarge: ${shot.alt}`}>
        <span className="window__bar"><i /><i /><i /><span>{new URL(project.links.live).host}</span></span>
        <img src={shot.src} alt="" />
      </button>
    </div>
  );
}

/* A small working model of double entry: every sale is written twice and both sides match */
const MENU = [
  { name: "Chicken Biryani", price: 450 },
  { name: "Chicken Tikka", price: 650 },
  { name: "Daal Chawal", price: 300 },
  { name: "Garlic Naan", price: 120 },
];
const START = MENU.map((m, i) => ({ id: i + 1, ...m }));

function Ledger({ say }) {
  const [sales, setSales] = useState(START);
  const total = sales.reduce((sum, s) => sum + s.price, 0);
  const sell = (item) => {
    setSales((all) => [...all, { id: all.length + 1, ...item }]);
    say(`${item.name} sold. ${rupees(item.price)} added to both sides.`);
  };
  return (
    <div className="ledger glass">
      <h4>Sell a dish and watch the books</h4>
      <p>This small model shows what the app does on every paid order.</p>
      <div className="ledger__menu">
        {MENU.map((m) => (
          <button type="button" key={m.name} onClick={() => sell(m)}>{m.name} <b>{rupees(m.price)}</b></button>
        ))}
      </div>
      <div className="ledger__book">
        <table>
          <thead><tr><th>Sale</th><th>Cash (debit)</th><th>Sales (credit)</th></tr></thead>
          <tbody>
            {sales.slice(-4).map((s) => (
              <tr key={s.id}><td>{s.name}</td><td>{rupees(s.price)}</td><td>{rupees(s.price)}</td></tr>
            ))}
          </tbody>
          <tfoot aria-live="polite">
            <tr><td>Total of {sales.length} {sales.length === 1 ? "sale" : "sales"}</td><td>{rupees(total)}</td><td>{rupees(total)}</td></tr>
          </tfoot>
        </table>
      </div>
      <p className="ledger__foot">
        <strong>Balanced</strong>
        <button type="button" onClick={() => setSales(START)}>Start again</button>
      </p>
    </div>
  );
}

function Featured({ project, flip, onZoom, onCode, children }) {
  return (
    <article className={flip ? "project project--flip" : "project"}>
      <div className="project__head">
        <p className="project__tag">Featured Project</p>
        <h3>{project.name}</h3>
        <p className="project__about glass">{project.tagline}. {project.summary}</p>
        <p className="project__tech">{project.tech.join(" · ")}</p>
        <p className="actions">
          <Out className="btn" href={project.links.live}>Open the live app</Out>
          <button type="button" className="btn btn--line" onClick={() => onCode(project)}>See how it works</button>
        </p>
        <p className="note">{project.note}</p>
      </div>
      <div className="project__media">
        <Screens project={project} onZoom={onZoom} />
        {project.phone && (
          <button type="button" className="phone" onClick={() => onZoom(project.phone)} aria-label={`Enlarge: ${project.phone.alt}`}>
            <img src={project.phone.src} alt="" />
          </button>
        )}
      </div>
      <div className={children ? "project__more project__more--two" : "project__more"}>
        {children}
        <div className="glass panel">
          <h4>What it does</h4>
          <ul className="facts">{project.features.map((f) => <li key={f}>{f}</li>)}</ul>
        </div>
      </div>
    </article>
  );
}

function Projects({ onZoom, onCode, say }) {
  const [pos, shop] = projects;
  return (
    <section className="wrap band" id="projects">
      <Featured project={pos} onZoom={onZoom} onCode={onCode}><Ledger say={say} /></Featured>
      <Featured project={shop} onZoom={onZoom} onCode={onCode} flip />
    </section>
  );
}

function Contact({ onCopy }) {
  return (
    <footer className="contact" id="contact">
      <Globe horizon />
      <div className="wrap">
        <h2>Hiring an {profile.seeking}?</h2>
        <p className="lead">Write to me. I'd be glad to walk you through either project.</p>
        <p className="contact__mail"><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
        <p className="actions">
          <button type="button" className="btn" onClick={onCopy}>Copy email</button>
          <a className="btn btn--line" href={profile.cv} download>Download CV</a>
        </p>
        <p className="links">
          <Out href={profile.linkedin}>LinkedIn</Out>
          <Out href={profile.github}>GitHub</Out>
          <a href="#top">Back to top</a>
        </p>
      </div>
      <p className="contact__end">© {YEAR} {profile.name}, {profile.location}</p>
    </footer>
  );
}

/* One glass pop-up for everything: contact, code and enlarged screenshots */
function Popup({ popup, onClose, onCopy }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (popup && !d.open) d.showModal();
    if (!popup && d.open) d.close();
  }, [popup]);
  const { shot, project, contact, job } = popup ?? {};
  return (
    <dialog ref={ref} className={shot ? "popup popup--shot" : "popup"} onClose={onClose}
      aria-label={shot ? shot.alt : project ? project.code.title : job ? job.role : "Contact me"}
      onClick={(e) => e.target === ref.current && onClose()}>
      <div className="popup__box glass">
        <button type="button" className="popup__close" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
        </button>
        {shot && <><img src={shot.src} alt="" /><p>{shot.alt}</p></>}
        {project && (
          <>
            <h2>{project.code.title}</h2>
            <p className="lead">{project.code.why}</p>
            <div className="code">
              <p>{project.code.file}</p>
              <pre tabIndex="0">{project.code.text.split("\n").map((line, i) => (
                <code key={i}>{colour(line).map(([t, c], j) => <span key={j} className={c}>{t}</span>)}{"\n"}</code>
              ))}</pre>
            </div>
            <p className="note">Shortened from the real file in {project.name}.</p>
            <p className="actions">
              <Out className="btn" href={project.links.code}>Read it all on GitHub</Out>
              <Out className="btn btn--line" href={project.links.live}>Open the live app</Out>
            </p>
          </>
        )}
        {job && (
          <>
            <WorkIcon shape={job.icon} />
            <h2>{job.role}</h2>
            <p className="lead">{job.org}</p>
            <p className="note">{job.dates}</p>
            <ul className="facts">{job.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
          </>
        )}
        {contact && (
          <>
            <h2>Let's talk</h2>
            <p className="lead">I'm looking for an {profile.seeking} role. Email is the quickest way to reach me.</p>
            <p className="popup__mail"><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
            <p className="actions">
              <button type="button" className="btn" onClick={onCopy}>Copy email</button>
              <a className="btn btn--line" href={profile.cv} download>Download CV</a>
            </p>
            <p className="links">
              <Out href={profile.linkedin}>LinkedIn</Out>
              <Out href={profile.github}>GitHub</Out>
            </p>
          </>
        )}
      </div>
    </dialog>
  );
}

export default function App() {
  const [popup, setPopup] = useState(null);
  const [toast, setToast] = useState(null);
  const close = () => setPopup(null);
  const say = (text) => setToast({ text, at: Date.now() });

  // A link such as /#certificates arrives before the page is drawn, so go there once it is
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      close();
      say("Email address copied.");
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <>
      <Nav onContact={() => setPopup({ contact: true })} />
      <Hero />
      <main>
        <Experience onJob={(job) => setPopup({ job })} />
        <Certificates onZoom={(shot) => setPopup({ shot })} />
        <Skills />
        <Projects onZoom={(shot) => setPopup({ shot })} onCode={(project) => setPopup({ project })} say={say} />
      </main>
      <Contact onCopy={copy} />
      <Popup popup={popup} onClose={close} onCopy={copy} />
      <div className="toasts" role="status">{toast && <p key={toast.at} className="toast glass">{toast.text}</p>}</div>
    </>
  );
}
