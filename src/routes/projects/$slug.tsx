import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, CircleAlert, CircleCheck, Lightbulb, Wrench } from "lucide-react";
import { Shell } from "@/components/shell";
import { IconTile } from "@/components/marks";
import { profile, projectBySlug } from "@/data/profile";

export const Route = createFileRoute("/projects/$slug")({
  head: ({ params }) => {
    const project = projectBySlug(params.slug);
    return {
      meta: [
        { title: project ? `${project.title} · Tayyab Tariq` : "Project · Tayyab Tariq" },
        { name: "description", content: project?.summary ?? "Case study by Tayyab Tariq." },
      ],
    };
  },
  component: StudyPage,
});

function StudyPage() {
  const { slug } = Route.useParams();
  const project = projectBySlug(slug);

  if (!project) {
    return (
      <Shell>
        <section className="section">
          <div className="frame">
            <h1 className="display text-4xl">I can’t find that project.</h1>
            <Link to="/projects" className="btn btn-ghost mt-6">
              See all projects
            </Link>
          </div>
        </section>
      </Shell>
    );
  }

  return (
    <Shell>
      <section className="section">
        <div className="frame">
          <Link to="/projects" className="kicker">
            All work
          </Link>
          <span className="kind-row mt-6">
            <IconTile name={project.category} />
            <p className="kicker">
              {project.category} · {project.role}
            </p>
          </span>
          <h1 className="display mt-3 max-w-3xl text-5xl">{project.title}</h1>
          <p className="lede mt-4">{project.summary}</p>

          <div className="mt-10 grid gap-4">
            <article className="note">
              <h2 className="kicker kind-row">
                <CircleAlert size={16} aria-hidden /> The problem
              </h2>
              <p className="mt-3">{project.problem}</p>
            </article>
            {project.insight ? (
              <article className="note">
                <h2 className="kicker kind-row">
                  <Lightbulb size={16} aria-hidden /> What made it hard
                </h2>
                <p className="mt-3">{project.insight}</p>
              </article>
            ) : null}
            <article className="note">
              <h2 className="kicker kind-row">
                <Wrench size={16} aria-hidden />{" "}
                {project.team ? "What the team built" : "What I built"}
              </h2>
              <ul className="points mt-3">
                {project.built.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
            <article className="note">
              <h2 className="kicker kind-row">
                <CircleCheck size={16} aria-hidden /> The result
              </h2>
              <p className="mt-3">{project.result}</p>
            </article>
          </div>

          <div className="tags mt-8">
            {project.technologies.map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </div>

          <div className="actions">
            <Link to="/contact" className="btn btn-primary">
              {profile.primaryAction} <ArrowUpRight size={16} aria-hidden />
            </Link>
            <Link to="/projects" className="btn btn-ghost">
              All projects
            </Link>
          </div>
        </div>
      </section>
    </Shell>
  );
}
