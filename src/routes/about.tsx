import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { about, principles, profile } from "@/data/profile";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [{ title: "About · Tayyab Tariq" }, { name: "description", content: about[0] }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <Shell>
      <section className="page frame">
        <h1>An engineer who starts with the problem</h1>
        <div className="about-head">
          <div className="prose">
            {about.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
          <img
            className="headshot"
            src={profile.headshot}
            alt={`${profile.fullName}, ${profile.title}`}
            loading="lazy"
            onError={(event) => {
              // Hide gracefully until a real photo is dropped at profile.headshot.
              event.currentTarget.style.display = "none";
            }}
          />
        </div>

        <h2 className="sub">What you can expect</h2>
        <div className="skills">
          {principles.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>

        <h2 className="sub">Certifications and education</h2>
        <dl className="tools">
          {profile.credentials.map((item) => (
            <div key={item.name}>
              <dt>{item.name}</dt>
              <dd>{item.from}</dd>
            </div>
          ))}
        </dl>

        <div className="actions">
          <Link to="/contact" className="btn btn-primary">
            {profile.primaryAction}
          </Link>
          <Link to="/experience" className="btn btn-ghost">
            See my experience
          </Link>
        </div>
      </section>
    </Shell>
  );
}
