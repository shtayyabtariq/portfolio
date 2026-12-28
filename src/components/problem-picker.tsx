import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { FlowMap } from "@/components/flow-map";
import { problems, projectBySlug } from "@/data/profile";

export function ProblemPicker() {
  const [slug, setSlug] = useState(problems[0].slug);
  const project = projectBySlug(slug);
  const selected = problems.find((item) => item.slug === slug);

  return (
    <div className="picker">
      <h2 id="picker-title">Does one of these sound familiar?</h2>
      <div className="picker-list" role="group" aria-labelledby="picker-title">
        {problems.map((item) => (
          <button
            key={item.slug}
            type="button"
            aria-pressed={item.slug === slug}
            onClick={() => setSlug(item.slug)}
          >
            {item.ask}
          </button>
        ))}
      </div>
      {/* Concise announcement only — the full map re-reading on every tap was noise. */}
      <p className="sr-only" role="status">
        {selected ? `Showing how this was solved: ${selected.ask}` : ""}
      </p>
      {project?.flow ? (
        <div className="picker-answer">
          <p className="picker-lead">
            {project.team ? "How our team solved it" : "How I solved it"}
          </p>
          <FlowMap key={slug} flow={project.flow} compact />
          <Link to="/projects/$slug" params={{ slug }} className="text-link">
            Read the case study
          </Link>
        </div>
      ) : null}
    </div>
  );
}
