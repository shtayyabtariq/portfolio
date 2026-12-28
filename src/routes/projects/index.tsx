import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Shell } from "@/components/shell";
import { ProjectCard } from "@/components/project-card";
import { featuredProjects, moreProjects } from "@/data/profile";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Work · Tayyab Tariq" },
      {
        name: "description",
        content:
          "Case studies in automation, AI assistants, data, full-stack products and cloud releases.",
      },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <Shell>
      <section className="section">
        <div className="frame">
          <p className="kicker">Work</p>
          <h1 className="display mt-3 text-5xl">Selected projects</h1>
          <p className="lede mt-4">
            Six case studies: the problem, what made it hard, what was built and the result.
            Team projects are labeled.
          </p>
          <ul className="project-grid mt-8">
            {featuredProjects.map((project) => (
              <li key={project.slug}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>

          <h2 className="display mt-14 text-3xl">More work</h2>
          <ul className="mt-6">
            {moreProjects.map((project) => (
              <li key={project.slug}>
                <Link
                  to="/projects/$slug"
                  params={{ slug: project.slug }}
                  className="role more-row"
                >
                  <p className="when">
                    {project.category}
                    {project.team ? " · Team" : ""}
                  </p>
                  <div>
                    <h3>
                      {project.title} <ArrowUpRight size={16} aria-hidden />
                    </h3>
                    <p className="text-muted">{project.summary}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Shell>
  );
}
