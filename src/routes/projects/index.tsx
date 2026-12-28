import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Shell } from "@/components/shell";
import { IconTile, Mark } from "@/components/marks";
import { projectFilters, projects } from "@/data/profile";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Work · Tayyab Tariq" },
      {
        name: "description",
        content: "Case studies across product builds, cloud platforms, and the automation inside those products.",
      },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const [filter, setFilter] = useState("All");
  const active = projectFilters.find((item) => item.label === filter) ?? projectFilters[0];
  const visible =
    active.categories.length === 0
      ? projects
      : projects.filter((project) => active.categories.includes(project.category));

  return (
    <Shell>
      <section className="section">
        <div className="frame">
          <p className="kicker">Work</p>
          <h1 className="display mt-3 text-5xl">Projects</h1>
          <p className="lede mt-4">Each case is the problem, what I changed, and what the team could verify.</p>
          <div className="tags" role="group" aria-label="Filter projects">
            {projectFilters.map((item) => (
              <button
                key={item.label}
                type="button"
                className="chip"
                aria-pressed={filter === item.label}
                onClick={() => setFilter(item.label)}
              >
                <Mark name={item.label} size={15} />
                {item.label}
              </button>
            ))}
          </div>
          <ul className="project-grid mt-8">
            {visible.map((project) => (
              <li key={project.slug}>
                <Link to="/projects/$slug" params={{ slug: project.slug }} className="project">
                  <span className="kind-row">
                    <IconTile name={project.category} />
                    <span className="kind">{project.category}</span>
                  </span>
                  <h3>{project.title}</h3>
                  <p className="text-sm text-muted">{project.summary}</p>
                  <span className="more">
                    Open the case <ArrowUpRight size={14} aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Shell>
  );
}
