import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Activity, Code2, Compass, Rocket } from "lucide-react";
import { Shell } from "@/components/shell";
import { IconTile, ToolIcon } from "@/components/marks";
import { Reel } from "@/components/reel";
import { aiEngineering, expertise, experience, profile, projects, stack, stats } from "@/data/profile";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tayyab Tariq — Contractor and Consultant" },
      {
        name: "description",
        content:
          "Muhammad Tayyab Tariq. Nine years of full-stack product work, from commerce systems to enterprise platforms and AI.",
      },
    ],
  }),
  component: Home,
});

const pipe = [
  { label: "Shape", icon: Compass },
  { label: "Build", icon: Code2 },
  { label: "Ship", icon: Rocket },
  { label: "Run", icon: Activity },
];
const shown = [
  "enterprise-short-links",
  "azure-release-engineering",
  "coaching-sales-automation",
  "bilingual-retail-assistant",
  "application-document-checks",
  "marketplace-fulfillment",
];

function Home() {
  const featured = shown
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project) => project != null);

  return (
    <Shell>
      <Reel />

      <section className="section" aria-labelledby="intro-title">
        <div className="frame intro-block">
          <p className="kicker">{profile.place}</p>
          <h1 id="intro-title" className="display word mt-3 text-5xl">
            {profile.fullName}
          </h1>
          <p className="lede rise-line mt-4">{profile.intro}</p>
          <dl className="stat-row mt-8">
            {stats.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
          <div className="live-pipe" aria-label="How the work moves">
            <div className="live-pipe-line" aria-hidden>
              <span className="bead" />
            </div>
            <ol>
              {pipe.map((step) => (
                <li key={step.label}>
                  <step.icon size={16} strokeWidth={1.75} aria-hidden />
                  {step.label}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="expertise-title">
        <div className="frame">
          <p className="kicker">Expertise</p>
          <h2 id="expertise-title" className="display mt-3 text-4xl">
            Where the nine years went
          </h2>
          <div className="align-grid three mt-8">
            {expertise.map((item) => (
              <article key={item.title} className="align-card">
                <IconTile name={item.title === "AI engineering" ? "AI engineering" : item.title} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="ai-title">
        <div className="frame">
          <p className="kicker">AI engineering</p>
          <h2 id="ai-title" className="display mt-3 text-4xl">
            Four systems, each tested against a real mistake
          </h2>
          <div className="align-grid two mt-8">
            {aiEngineering.map((item) => (
              <Link key={item.slug} to="/projects/$slug" params={{ slug: item.slug }} className="align-card">
                <IconTile name="AI engineering" />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="more">
                  Read the case <ArrowUpRight size={14} aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="record-title">
        <div className="frame">
          <p className="kicker">Experience</p>
          <h2 id="record-title" className="display mt-3 text-4xl">
            The roles
          </h2>
          <div className="align-grid two mt-8">
            {experience.map((item) => (
              <article key={item.period} className="align-card">
                <IconTile name="Record" />
                <p className="when">{item.period}</p>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="work-title">
        <div className="frame">
          <div className="section-head">
            <div>
              <p className="kicker">Projects</p>
              <h2 id="work-title" className="display mt-3 text-4xl">
                Selected work
              </h2>
            </div>
            <Link to="/projects" className="btn btn-ghost">
              All projects <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>
          <div className="align-grid three mt-8">
            {featured.map((project) => (
              <Link key={project.slug} to="/projects/$slug" params={{ slug: project.slug }} className="align-card">
                <span className="kind-row">
                  <IconTile name={project.category} />
                  <span className="kind">{project.category}</span>
                </span>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <span className="more">
                  Read the case <ArrowUpRight size={14} aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="stack-title">
        <div className="frame">
          <p className="kicker">Tech stack</p>
          <h2 id="stack-title" className="display mt-3 text-4xl">
            The tools on that work
          </h2>
          <ul className="stack-icons mt-8">
            {stack.map((item) => (
              <li key={item}>
                <ToolIcon name={item} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="hire-title">
        <div className="frame">
          <p className="kicker">Engagements</p>
          <h2 id="hire-title" className="display mt-3 text-4xl">
            If the work fits, there are two ways to start
          </h2>
          <div className="align-grid two mt-8">
            <article className="align-card">
              <IconTile name="Delivery" />
              <h3>Contractor</h3>
              <p>
                As at Microsoft through Lumovy: I join the team, lead the work, and ship on your release process. Short links, shared components, and regional rollouts are that kind of engagement.
              </p>
            </article>
            <article className="align-card">
              <IconTile name="AI engineering" />
              <h3>Consultant</h3>
              <p>
                A defined build: the sales path from a booked call to payment, the WhatsApp assistant, or document checks on a live form. I deliver that piece and leave a record the team can run.
              </p>
            </article>
          </div>
          <Link to="/contact" className="btn btn-primary mt-6">
            {profile.primaryAction} <ArrowUpRight size={16} aria-hidden />
          </Link>
        </div>
      </section>
    </Shell>
  );
}
