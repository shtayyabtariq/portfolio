import { createFileRoute, Link } from "@tanstack/react-router";
import { Gamepad2, Trophy } from "lucide-react";
import { Availability } from "@/components/availability";
import { ContactSection } from "@/components/contact-section";
import { LeadProject } from "@/components/lead-project";
import { LogoWall } from "@/components/logo-wall";
import { ProjectRow } from "@/components/project-row";
import { Shell } from "@/components/shell";
import { StackPanel } from "@/components/stack-panel";
import { TechIcon } from "@/components/tech-icon";
import {
  about,
  aiEngineering,
  capabilities,
  engagements,
  experience,
  featuredProjects,
  hobbies,
  keySkills,
  moreProjects,
  principles,
  profile,
  skillGroups,
  stats,
  steps,
} from "@/data/profile";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tayyab Tariq — Forward Deployed Engineer" },
      { name: "description", content: profile.metaDescription },
    ],
    links: [{ rel: "canonical", href: profile.siteUrl }],
  }),
  component: Home,
});

function Home() {
  const [lead, ...otherFeatured] = featuredProjects;

  return (
    <Shell>
      <section className="hero">
        <div className="frame hero-grid">
          <div className="hero-text">
            <Availability />
            <h1>{profile.headline}</h1>
            <p className="lede">{profile.intro}</p>
            <div className="actions">
              <Link to="/" hash="contact" className="btn btn-primary">
                {profile.primaryAction}
              </Link>
              <Link to="/" hash="work" className="btn btn-ghost">
                {profile.secondaryAction}
              </Link>
            </div>
            <p className="quiet">
              Available as a contractor or consultant, from {profile.place} ({profile.timezone}).
            </p>
            <LogoWall />
          </div>
          <StackPanel />
        </div>
      </section>

      <section className="frame" aria-label="Experience in numbers">
        <dl className="proof reveal">
          {stats.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="ai" className="section frame" aria-labelledby="ai-title">
        <p className="kicker">// ai engineering</p>
        <h2 id="ai-title">{aiEngineering.title}</h2>
        <p className="lede">{aiEngineering.intro}</p>
        <div className="ai-grid reveal">
          {aiEngineering.items.map((item) => (
            <Link
              key={item.slug}
              to="/projects/$slug"
              params={{ slug: item.slug }}
              className="ai-card"
            >
              <span className="chip chip-live">{item.status}</span>
              <h3>{item.title}</h3>
              <p>{item.note}</p>
              <span className="cs">Read the case study</span>
            </Link>
          ))}
        </div>
        <p className="quiet ai-cert">{aiEngineering.cert}</p>
      </section>

      <section className="section frame" aria-labelledby="value-title">
        <p className="kicker">// what i do</p>
        <h2 id="value-title">Where I create the most value</h2>
        <div className="skills reveal">
          {keySkills.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <Link to="/projects/$slug" params={{ slug: item.slug }} className="text-link">
                {item.proof}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="section frame" aria-labelledby="skills-list-title">
        <p className="kicker">// skills</p>
        <h2 id="skills-list-title">Skills</h2>
        <div className="skill-groups skill-groups-wide reveal">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.label}>
              <h3>{group.label}</h3>
              <ul className="specialties" aria-label={group.label}>
                {group.skills.map((skill) => (
                  <li key={skill} className="chip">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="work" className="section frame" aria-labelledby="work-title">
        <p className="kicker">// work</p>
        <h2 id="work-title">Problems I’ve solved</h2>
        {lead ? <LeadProject project={lead} /> : null}
        <ul className="rows">
          {otherFeatured.map((project) => (
            <li key={project.slug}>
              <ProjectRow project={project} />
            </li>
          ))}
        </ul>
        <h3 className="sub">More work</h3>
        <ul className="rows">
          {moreProjects.map((project) => (
            <li key={project.slug}>
              <ProjectRow project={project} />
            </li>
          ))}
        </ul>
      </section>

      <section className="section frame" aria-labelledby="stack-title">
        <p className="kicker">// stack</p>
        <h2 id="stack-title">The stack I deliver on</h2>
        <div className="stack-list reveal">
          {capabilities.map((item) => (
            <div className="stack-cat" key={item.title}>
              <h3>{item.title}</h3>
              <p className="quiet">{item.description}</p>
              <ul className="tool-chips" aria-label={item.title}>
                {item.tools.map((tool) => (
                  <li className="tool-chip" key={tool}>
                    <TechIcon name={tool} size={16} />
                    <span>{tool}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="experience" className="section frame" aria-labelledby="experience-title">
        <p className="kicker">// experience</p>
        <h2 id="experience-title">Track record</h2>
        <ol className="rows rows-timeline reveal">
          {experience.map((item) => (
            <li
              key={`${item.company}-${item.period}`}
              className={item.current ? "row is-current" : "row"}
            >
              <p className="row-side">{item.period}</p>
              <div>
                <h3>{item.company}</h3>
                <p className="row-highlight">{item.role}</p>
                <p>{item.summary}</p>
                {item.points.length > 0 ? (
                  <ul className="points">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="hobbies" className="section frame" aria-labelledby="hobbies-title">
        <p className="kicker">// hobbies</p>
        <h2 id="hobbies-title">Away from the keyboard</h2>
        <div className="carousel reveal" role="list" tabIndex={0} aria-label="Hobbies, scroll horizontally">
          {hobbies.map((hobby) => (
            <figure className="hobby-card" role="listitem" key={hobby.title}>
              <img
                src={hobby.img}
                alt=""
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
              <span className="hobby-icon" aria-hidden>
                {hobby.icon === "game" ? <Gamepad2 /> : <Trophy />}
              </span>
              <figcaption>
                <strong>{hobby.title}</strong>
                <span>{hobby.blurb}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="about" className="section frame" aria-labelledby="about-title">
        <p className="kicker">// about</p>
        <h2 id="about-title">An engineer who starts with the problem</h2>
        <div className="about-head">
          <div className="prose">
            {about.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
          <img
            className="headshot"
            src={profile.headshot}
            alt={`${profile.fullName}, ${profile.title}`}
            loading="lazy"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
        </div>
        <h3 className="sub">What you can expect</h3>
        <div className="skills reveal">
          {principles.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <h3 className="sub">Certifications and education</h3>
        <dl className="tools">
          {profile.credentials.map((item) => (
            <div key={item.name}>
              <dt>{item.name}</dt>
              <dd>{item.from}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section frame" aria-labelledby="how-title">
        <p className="kicker">// process</p>
        <h2 id="how-title">How I work with you</h2>
        <ol className="journey reveal">
          {steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="hire" aria-labelledby="hire-title">
        <div className="frame">
          <p className="kicker">// engagement</p>
          <h2 id="hire-title">Two ways to work together</h2>
          <div className="hire-grid reveal">
            {engagements.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.lead}</p>
                <ul className="points">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <Link to="/" hash="contact" className="btn btn-primary">
            {profile.primaryAction}
          </Link>
        </div>
      </section>

      <ContactSection />
    </Shell>
  );
}
