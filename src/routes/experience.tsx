import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Shell } from "@/components/shell";
import { experience, profile } from "@/data/profile";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: "Experience · Tayyab Tariq" },
      {
        name: "description",
        content:
          "Contract engineer and team lead on a Microsoft engagement through Lumovy, with earlier work at SolutionsLoft, Tekyard, Octacer and Metadort.",
      },
    ],
  }),
  component: ExperiencePage,
});

function ExperiencePage() {
  return (
    <Shell>
      <section className="section">
        <div className="frame">
          <p className="kicker">2017 – present</p>
          <h1 className="display mt-3 text-5xl">Experience</h1>
          <p className="lede mt-4">
            From first mobile apps to leading a team on an enterprise platform, close to clients,
            releases and production support along the way.
          </p>
          <ol className="rail mt-8">
            {experience.map((item) => (
              <li key={`${item.company}-${item.period}`} className="role">
                <p className="when">{item.period}</p>
                <div>
                  <h2 className="role-title">{item.company}</h2>
                  <p className="role-name">{item.role}</p>
                  <p className="text-muted mt-2">{item.summary}</p>
                  {item.points.length > 0 ? (
                    <ul className="points mt-3">
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
          <div className="actions">
            <Link to="/contact" className="btn btn-primary">
              {profile.primaryAction} <ArrowUpRight size={16} aria-hidden />
            </Link>
            <Link to="/projects" className="btn btn-ghost">
              {profile.secondaryAction}
            </Link>
          </div>
        </div>
      </section>
    </Shell>
  );
}
