import { createFileRoute, Link } from "@tanstack/react-router";
import { Availability } from "@/components/availability";
import { LeadProject } from "@/components/lead-project";
import { LogoWall } from "@/components/logo-wall";
import { ProjectRow } from "@/components/project-row";
import { Shell } from "@/components/shell";
import {
  aiEngineering,
  capabilities,
  engagements,
  experience,
  featuredProjects,
  keySkills,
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
  }),
  component: Home,
});

function Home() {
  // The opening already shows the first project’s map, so lead with a different one here.
  const lead = featuredProjects.find((project) => project.slug === "enterprise-short-links");
  const others = featuredProjects.filter((project) => project !== lead);

  return (
    <Shell>
      <section className="hero">
        <div className="frame hero-grid">
          <div className="hero-text">
            <Availability />
            <h1>{profile.headline}</h1>
            <p className="lede">{profile.intro}</p>
            <div className="actions">
              <Link to="/contact" className="btn btn-primary">
                {profile.primaryAction}
              </Link>
              <Link to="/projects" className="btn btn-ghost">
                {profile.secondaryAction}
              </Link>
            </div>
            <p className="quiet">
              Available as a contractor or consultant, from {profile.place} ({profile.timezone}).
            </p>
            <LogoWall />
          </div>
          <section className="skills-panel" aria-labelledby="skills-panel-title">
            <h2 id="skills-panel-title">Skills</h2>
            <div className="skill-groups">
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
        <div className="section-head">
          <h2 id="ai-title">{aiEngineering.title}</h2>
          <Link to="/projects" className="text-link">
            See all projects
          </Link>
        </div>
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

      <section className="section frame" aria-labelledby="skills-title">
        <h2 id="skills-title">Where I create the most value</h2>
        <div className="skills">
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

      <section className="section frame" aria-labelledby="work-title">
        <div className="section-head">
          <h2 id="work-title">Problems I’ve solved</h2>
          <Link to="/projects" className="text-link">
            See all projects
          </Link>
        </div>
        {lead ? <LeadProject project={lead} /> : null}
        <ul className="rows">
          {others.slice(0, 3).map((project) => (
            <li key={project.slug}>
              <ProjectRow project={project} />
            </li>
          ))}
        </ul>
      </section>

      <section className="section frame" aria-labelledby="tools-title">
        <h2 id="tools-title">The stack I deliver on</h2>
        <dl className="tools">
          {capabilities.map((item) => (
            <div key={item.title}>
              <dt>{item.title}</dt>
              <dd>{item.tools.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section frame" aria-labelledby="record-title">
        <div className="section-head">
          <h2 id="record-title">Track record</h2>
          <Link to="/experience" className="text-link">
            See full experience
          </Link>
        </div>
        <ul className="rows">
          {experience.slice(0, 3).map((item) => (
            <li key={`${item.company}-${item.period}`} className="row">
              <p className="row-side">{item.period}</p>
              <div>
                <h3>{item.company}</h3>
                <p className="row-highlight">{item.role}</p>
                <p>{item.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="section frame" aria-labelledby="how-title">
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
          <Link to="/contact" className="btn btn-primary">
            {profile.primaryAction}
          </Link>
        </div>
      </section>
    </Shell>
  );
}
