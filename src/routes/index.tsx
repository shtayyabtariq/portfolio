import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Shell } from "@/components/shell";
import { IconTile } from "@/components/marks";
import { ProjectCard } from "@/components/project-card";
import {
  capabilities,
  engagements,
  experience,
  featuredProjects,
  keySkills,
  profile,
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
  return (
    <Shell>
      <section className="section hero" aria-labelledby="intro-title">
        <div className="frame">
          <p className="kicker">{profile.title}</p>
          <h1 id="intro-title" className="display hero-title">
            {profile.headline}
          </h1>
          <p className="lede hero-lede">{profile.intro}</p>
          <div className="actions">
            <Link to="/contact" className="btn btn-primary">
              {profile.primaryAction} <ArrowUpRight size={16} aria-hidden />
            </Link>
            <Link to="/projects" className="btn btn-ghost">
              {profile.secondaryAction}
            </Link>
          </div>
          <p className="hero-note">
            Available as a contractor or consultant · {profile.place} ({profile.timezone})
          </p>
          <dl className="stat-row">
            {stats.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section flush" aria-labelledby="key-skills-title">
        <div className="frame">
          <h2 id="key-skills-title" className="display text-4xl">
            Four things I do best
          </h2>
          <div className="align-grid two mt-8">
            {keySkills.map((item) => (
              <Link
                key={item.title}
                to="/projects/$slug"
                params={{ slug: item.slug }}
                className="align-card"
              >
                <IconTile name={item.title} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="more skill-proof">
                  {item.proof} <ArrowUpRight size={14} aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section flush" aria-labelledby="work-title">
        <div className="frame">
          <div className="section-head">
            <h2 id="work-title" className="display text-4xl">
              Problems I’ve worked on
            </h2>
            <Link to="/projects" className="btn btn-ghost">
              All projects <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>
          <ul className="project-grid mt-8">
            {featuredProjects.slice(0, 4).map((project) => (
              <li key={project.slug}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section flush" aria-labelledby="how-title">
        <div className="frame">
          <h2 id="how-title" className="display text-4xl">
            How I work with you
          </h2>
          <ol className="step-row mt-8">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className="step-no">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section flush" aria-labelledby="skills-title">
        <div className="frame">
          <h2 id="skills-title" className="display text-4xl">
            What I can build
          </h2>
          <div className="align-grid three mt-8">
            {capabilities.map((item) => (
              <article key={item.title} className="align-card">
                <IconTile name={item.title} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <p className="tool-line">{item.tools.join(" · ")}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section flush" aria-labelledby="record-title">
        <div className="frame">
          <div className="section-head">
            <h2 id="record-title" className="display text-4xl">
              Recent experience
            </h2>
            <Link to="/experience" className="btn btn-ghost">
              Full experience <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>
          <ul className="mt-8">
            {experience.slice(0, 3).map((item) => (
              <li key={`${item.company}-${item.period}`} className="role">
                <p className="when">{item.period}</p>
                <div>
                  <h3>{item.company}</h3>
                  <p className="text-muted">
                    {item.role}. {item.summary}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section flush" aria-labelledby="hire-title">
        <div className="frame">
          <h2 id="hire-title" className="display text-4xl">
            Two ways to work together
          </h2>
          <div className="align-grid two mt-8">
            {engagements.map((item) => (
              <article key={item.title} className="align-card">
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
          <Link to="/contact" className="btn btn-primary mt-6">
            {profile.primaryAction} <ArrowUpRight size={16} aria-hidden />
          </Link>
        </div>
      </section>
    </Shell>
  );
}
