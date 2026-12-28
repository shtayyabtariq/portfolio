import { Link } from "@tanstack/react-router";
import { FlowMap } from "@/components/flow-map";
import type { Project } from "@/data/profile";

export function LeadProject({ project }: { project: Project }) {
  return (
    <article className="lead">
      <div className="lead-text">
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
      </div>
      {project.flow ? <FlowMap flow={project.flow} /> : null}
      <Link to="/projects/$slug" params={{ slug: project.slug }} className="text-link">
        Read the case study
      </Link>
    </article>
  );
}
