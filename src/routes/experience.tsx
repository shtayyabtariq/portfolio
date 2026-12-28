import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { experience, profile } from "@/data/profile";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: "Experience · Tayyab Tariq" },
      {
        name: "description",
        content:
          "Senior engineer and team lead on a Microsoft engagement through Lumovy, with earlier work at Solutions Loft, Tekyard Medical, Octacer and Metadort.",
      },
    ],
  }),
  component: ExperiencePage,
});

function ExperiencePage() {
  return (
    <Shell>
      <section className="page frame">
        <h1>Experience</h1>
        <p className="lede">
          Nine years, from first mobile apps to leading a team on an enterprise platform, with
          client work, releases and production support along the way.
        </p>
        <div className="actions">
          <Link to="/contact" className="btn btn-primary">
            {profile.primaryAction}
          </Link>
          <Link to="/projects" className="btn btn-ghost">
            {profile.secondaryAction}
          </Link>
        </div>
        <ol className="rows rows-timeline">
          {experience.map((item) => (
            <li
              key={`${item.company}-${item.period}`}
              className={item.current ? "row is-current" : "row"}
            >
              <p className="row-side">{item.period}</p>
              <div>
                <h2>{item.company}</h2>
                <p className="row-highlight">{item.role}</p>
                <p>{item.summary}</p>
                {item.points.length > 0 ? (
                  <ul className="points">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </Shell>
  );
}
