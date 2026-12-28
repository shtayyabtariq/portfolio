import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { FlowMap } from "@/components/flow-map";
import { problems, projectBySlug } from "@/data/profile";

export function ProblemPicker() {
  const [slug, setSlug] = useState(problems[0].slug);
  const project = projectBySlug(slug);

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
      {project?.flow ? (
        <div className="picker-answer" aria-live="polite">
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
