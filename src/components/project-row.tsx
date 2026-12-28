import { Link } from "@tanstack/react-router";
import type { Project } from "@/data/profile";

export function ProjectRow({ project }: { project: Project }) {
  return (
    <Link to="/projects/$slug" params={{ slug: project.slug }} className="row row-link">
      <p className="row-side">
        {project.category}
        {project.team ? <span className="tag">Team project</span> : null}
      </p>
      <div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        {project.highlight ? <p className="row-highlight">{project.highlight}</p> : null}
      </div>
    </Link>
  );
}
