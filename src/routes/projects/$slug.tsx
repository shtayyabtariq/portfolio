import { createFileRoute, Link } from "@tanstack/react-router";
import { CircleAlert, CircleCheck, Wrench } from "lucide-react";
import { Shell } from "@/components/shell";
import { IconTile } from "@/components/marks";
import { projectBySlug } from "@/data/profile";

export const Route = createFileRoute("/projects/$slug")({
  head: ({ params }) => {
    const project = projectBySlug(params.slug);
    return {
      meta: [
        { title: project ? `${project.title} · Tayyab Tariq` : "Project · Tayyab Tariq" },
        { name: "description", content: project?.summary ?? "Project note." },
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
            <h1 className="display text-4xl">That case is not on this site.</h1>
            <Link to="/projects" className="btn btn-ghost mt-6">
              Back to work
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
                <CircleAlert size={16} aria-hidden /> Challenge
              </h2>
              <p className="mt-3">{project.challenge}</p>
            </article>
            <article className="note">
              <h2 className="kicker kind-row">
                <Wrench size={16} aria-hidden /> What I did
              </h2>
              <p className="mt-3">{project.contribution}</p>
            </article>
            <article className="note">
              <h2 className="kicker kind-row">
                <CircleCheck size={16} aria-hidden /> Outcome
              </h2>
              <p className="mt-3">{project.outcome}</p>
            </article>
          </div>

          <div className="tags mt-8">
            {project.technologies.map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>
    </Shell>
  );
}
