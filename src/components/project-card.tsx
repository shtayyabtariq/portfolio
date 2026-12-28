import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { IconTile } from "@/components/marks";
import type { Project } from "@/data/profile";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link to="/projects/$slug" params={{ slug: project.slug }} className="project">
      <span className="kind-row">
        <IconTile name={project.category} />
        <span className="kind">
          {project.category}
          {project.team ? " · Team project" : ""}
        </span>
      </span>
      <h3>{project.title}</h3>
      <p className="text-muted">{project.summary}</p>
      <span className="more">
        Read the case study <ArrowUpRight size={14} aria-hidden />
      </span>
    </Link>
  );
}
