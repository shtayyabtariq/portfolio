import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { IconTile } from "@/components/marks";
import { experience } from "@/data/profile";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: "Experience · Tayyab Tariq" },
      { name: "description", content: "Latest role at Lumovy, non-FTE at Microsoft. Project manager at Octacer. Earlier engineering at SolutionsLoft and Metadort." },
    ],
  }),
  component: ExperiencePage,
});

function ExperiencePage() {
  return (
    <Shell>
      <section className="section">
        <div className="frame">
          <p className="kicker">Record</p>
          <h1 className="display mt-3 text-5xl">Experience</h1>
          <ol className="rail mt-8">
            {experience.map((item) => (
              <li key={item.period} className="role with-icon">
                <IconTile name="Record" />
                <div>
                  <p className="when">{item.period}</p>
                  <p>{item.summary}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </Shell>
  );
}
