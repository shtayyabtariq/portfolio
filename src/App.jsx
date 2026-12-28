import { useEffect, useState } from "react";
import { certs, education, metrics, moreWork, profile, roles, skillGroups, studies } from "./data.js";

const pages = [
  ["home", "Home"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["about", "About"],
  ["contact", "Contact"],
];

function parseHash() {
  const raw = window.location.hash.replace(/^#\/?/, "");
  const [page, slug] = raw.split("/");
  if (page === "projects" && slug) return { page: "study", slug };
  if (pages.some(([id]) => id === page)) return { page, slug: "" };
  return { page: "home", slug: "" };
}

export default function App() {
  const [route, setRoute] = useState(parseHash);
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  const [note, setNote] = useState("Hello Tayyab, I would like to talk about a role.");

  useEffect(() => {
    const onHash = () => {
      setRoute(parseHash());
      setOpen(false);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("tt-theme", next);
    setTheme(next);
  }

  const study = studies.find((item) => item.slug === route.slug);

  return (
    <>
      <a className="skip" href="#content">Skip to content</a>
      <header className="bar">
        <a className="brand" href="#/">Tayyab Tariq</a>
        <nav className={open ? "nav open" : "nav"} aria-label="Primary">
          {pages.map(([id, label]) => (
            <a key={id} href={id === "home" ? "#/" : `#/${id}`} aria-current={route.page === id ? "page" : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <div>
          <button className="ghost" type="button" aria-pressed={theme === "dark"} onClick={toggleTheme}>
            {theme === "dark" ? "Light" : "Dark"}
          </button>
          <button className="ghost menu" type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>
      <main id="content" className="wrap">
        {route.page === "home" && (
          <>
            <p className="kicker">Lahore · {profile.role}</p>
            <h1>{profile.name}</h1>
            <p className="lede">{profile.summary}</p>
            <div className="row">
              <a className="btn" href="#/projects">Read the work</a>
              <a className="btn-line" href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>
            <div className="metrics">
              {metrics.map((metric) => (
                <div key={metric.label}>
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
            <div className="section-head">
              <h2>Selected work</h2>
              <a href="#/projects">All projects</a>
            </div>
            <ul className="work">
              {studies.map((item, index) => (
                <li key={item.slug}>
                  <a href={`#/projects/${item.slug}`}>
                    <span className="muted">0{index + 1}</span>
                    <span>
                      <strong>{item.name}</strong>
                      <span className="muted">{item.problem}</span>
                    </span>
                    <span>{item.result}</span>
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}

        {route.page === "experience" && (
          <>
            <p className="kicker">Record</p>
            <h1>Experience</h1>
            <p className="lede">Ten years of delivery, newest first. SolutionsLoft is also covered by an experience letter for 15 November 2022 to 31 December 2023.</p>
            {roles.map((role) => (
              <article className="role" key={role.company + role.when}>
                <div>
                  <p className="muted">{role.when}</p>
                  <p className="muted">{role.where}</p>
                </div>
                <div>
                  <h2>{role.title} · {role.company}</h2>
                  {role.note ? <p className="muted">{role.note}</p> : null}
                  <ul>{role.points.map((point) => <li key={point}>{point}</li>)}</ul>
                  <p className="muted">{role.tools}</p>
                </div>
              </article>
            ))}
          </>
        )}

        {route.page === "projects" && (
          <>
            <p className="kicker">Case notes</p>
            <h1>Projects</h1>
            <p className="lede">Three pieces a reviewer can scan in a minute. Each one starts with the problem, then the work, then the result.</p>
            <ul className="cards">
              {studies.map((item) => (
                <li key={item.slug}>
                  <a href={`#/projects/${item.slug}`}>
                    <span className="muted">{item.kicker}</span>
                    <h3>{item.name}</h3>
                    <span className="muted">{item.problem}</span>
                    <span>Open the note</span>
                  </a>
                </li>
              ))}
            </ul>
            <h2>Also</h2>
            <ul className="work">
              {moreWork.map((item) => (
                <li className="plain" key={item.name}>
                  <strong>{item.name}</strong>
                  <span className="muted">{item.detail}</span>
                </li>
              ))}
            </ul>
          </>
        )}

        {route.page === "study" && study && (
          <>
            <a href="#/projects">All projects</a>
            <p className="kicker">{study.kicker} · {study.when}</p>
            <h1>{study.name}</h1>
            <h2>Problem</h2>
            <p>{study.problem}</p>
            <h2>What I did</h2>
            <ul className="did">{study.did.map((item) => <li key={item}>{item}</li>)}</ul>
            <h2>Result</h2>
            <p className="result">{study.result}</p>
            <p className="muted">{study.stack}</p>
          </>
        )}

        {route.page === "study" && !study && (
          <>
            <h1>That note is not on this site.</h1>
            <a href="#/projects">Back to projects</a>
          </>
        )}

        {route.page === "about" && (
          <>
            <p className="kicker">Background</p>
            <h1>About</h1>
            <p className="lede">{profile.summary}</p>
            <p>Currently Senior Software Engineer II at Lumovy on a Microsoft contract, based in Lahore.</p>
            <h2>Skills</h2>
            <ul className="skills">
              {skillGroups.map((group) => (
                <li key={group.name}>
                  <p className="kicker">{group.name}</p>
                  <p>{group.items}</p>
                </li>
              ))}
            </ul>
            <h2>Certifications</h2>
            <ul className="work">{certs.map((cert) => <li className="plain" key={cert}>{cert}</li>)}</ul>
            <h2>Education</h2>
            {education.map((item) => (
              <article className="role" key={item.degree}>
                <p className="muted">{item.when}</p>
                <div>
                  <strong>{item.degree}</strong>
                  <p className="muted">{item.school}</p>
                </div>
              </article>
            ))}
          </>
        )}

        {route.page === "contact" && (
          <>
            <p className="kicker">Reach</p>
            <h1>Contact</h1>
            <p className="lede">The note below opens your email app. Nothing is stored on this site.</p>
            <div className="tiles">
              <div className="tile"><p className="muted">Email</p><a href={`mailto:${profile.email}`}>{profile.email}</a></div>
              <div className="tile"><p className="muted">Phone</p><a href={profile.phoneHref}>{profile.phone}</a></div>
              <div className="tile"><p className="muted">LinkedIn</p><a href={profile.linkedin}>tayyab-tariq</a></div>
              <div className="tile"><p className="muted">GitHub</p><a href={profile.github}>shtayyabtariq</a></div>
            </div>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Hello from your portfolio")}&body=${encodeURIComponent(note)}`;
              }}
            >
              <label htmlFor="note">Note</label>
              <textarea id="note" rows={5} value={note} onChange={(event) => setNote(event.target.value)} />
              <button className="btn" type="submit">Open email</button>
            </form>
          </>
        )}
      </main>
      <footer className="foot">
        <div>
          <span>{profile.name} · {profile.place}</span>
          <span>
            <a href={`mailto:${profile.email}`}>Email</a>
            <a href={profile.linkedin}>LinkedIn</a>
            <a href={profile.github}>GitHub</a>
          </span>
        </div>
      </footer>
    </>
  );
}
