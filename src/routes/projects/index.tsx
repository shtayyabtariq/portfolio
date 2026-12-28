import { createFileRoute } from "@tanstack/react-router";
import { LeadProject } from "@/components/lead-project";
import { ProjectRow } from "@/components/project-row";
import { Shell } from "@/components/shell";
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
  const [lead, ...others] = featuredProjects;
  return (
    <Shell>
      <section className="page frame">
        <h1>Selected projects</h1>
        <p className="lede">
          Each case study covers the problem, what made it hard, what was built and the result. Team
          projects are labeled.
        </p>
        <LeadProject project={lead} />
        <ul className="rows">
          {others.map((project) => (
            <li key={project.slug}>
              <ProjectRow project={project} />
            </li>
          ))}
        </ul>
        <h2 className="sub">More work</h2>
        <ul className="rows">
          {moreProjects.map((project) => (
            <li key={project.slug}>
              <ProjectRow project={project} />
            </li>
          ))}
        </ul>
      </section>
    </Shell>
  );
}
