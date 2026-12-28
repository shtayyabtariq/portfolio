import { Link } from "@tanstack/react-router";
import type { Project } from "@/data/profile";

export function ProjectRow({ project }: { project: Project }) {
  return (
    <Link to="/projects/$slug" params={{ slug: project.slug }} className="row row-link">
      <div className="row-side row-meta">
        <span>{project.category}</span>
        {project.team ? <span className="chip">Team project</span> : null}
      </div>
      <div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        {project.highlight ? <p className="row-highlight">{project.highlight}</p> : null}
      </div>
    </Link>
  );
}
