import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { FlowMap } from "@/components/flow-map";
import { NotFound } from "@/components/not-found";
import { Shell } from "@/components/shell";
import { profile, projectBySlug, projects } from "@/data/profile";

export const Route = createFileRoute("/projects/$slug")({
  head: ({ params }) => {
    const project = projectBySlug(params.slug);
    const title = project ? `${project.title} · Tayyab Tariq` : "Project not found · Tayyab Tariq";
    const description = project?.summary ?? "Case study by Tayyab Tariq.";
    const url = `${profile.siteUrl}/projects/${params.slug}`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: StudyPage,
});

function StudyPage() {
  const { slug } = Route.useParams();
  const project = projectBySlug(slug);
  if (!project) return <NotFound />;

  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <Shell>
      <article className="page frame">
        <Link to="/" hash="work" className="back">
          <ArrowLeft size={18} aria-hidden /> All projects
        </Link>
        <h1>{project.title}</h1>
        <p className="lede">{project.summary}</p>

        <dl className="facts">
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          {project.highlight ? (
            <div>
              <dt>In short</dt>
              <dd>{project.highlight}</dd>
            </div>
          ) : null}
          <div>
            <dt>Built with</dt>
            <dd>{project.technologies.join(", ")}</dd>
          </div>
        </dl>

        {project.flow ? (
          <section className="case-map" aria-labelledby="map-title">
            <h2 id="map-title">How it works</h2>
            <FlowMap flow={project.flow} />
          </section>
        ) : null}

        <div className="case-body">
          <section>
            <h2>The problem</h2>
            <p>{project.problem}</p>
          </section>
          {project.insight ? (
            <section>
              <h2>What made it hard</h2>
              <p>{project.insight}</p>
            </section>
          ) : null}
          <section>
            <h2>{project.team ? "What the team built" : "What I built"}</h2>
            <ul className="points">
              {project.built.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2>The result</h2>
            <p>{project.result}</p>
          </section>
        </div>

        <div className="case-end">
          <Link to="/projects/$slug" params={{ slug: next.slug }} className="next">
            <span>Next project</span>
            <strong>{next.title}</strong>
          </Link>
          <Link to="/" hash="contact" className="btn btn-primary">
            {profile.primaryAction}
          </Link>
        </div>
      </article>
    </Shell>
  );
}
