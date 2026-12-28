import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, BadgeCheck, GraduationCap } from "lucide-react";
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
      <section className="section">
        <div className="frame">
          <p className="kicker">About</p>
          <h1 className="display mt-3 max-w-3xl text-5xl">
            An engineer who starts with the problem
          </h1>
          <div className="mt-6 grid max-w-3xl gap-4">
            {about.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="lede">
                {paragraph}
              </p>
            ))}
          </div>

          <h2 className="display mt-14 text-3xl">What you can expect</h2>
          <div className="align-grid two mt-6">
            {principles.map((item) => (
              <article key={item.title} className="align-card">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>

          <h2 className="display mt-14 text-3xl">Education and certification</h2>
          <ul className="contact-grid mt-6">
            <li className="note">
              <span className="ico">
                <BadgeCheck size={20} aria-hidden />
              </span>
              <p className="mt-3">{profile.credential}</p>
            </li>
            <li className="note">
              <span className="ico">
                <GraduationCap size={20} aria-hidden />
              </span>
              <p className="mt-3">{profile.education}</p>
            </li>
          </ul>

          <div className="actions">
            <Link to="/contact" className="btn btn-primary">
              {profile.primaryAction} <ArrowUpRight size={16} aria-hidden />
            </Link>
            <Link to="/experience" className="btn btn-ghost">
              See my experience
            </Link>
          </div>
        </div>
      </section>
    </Shell>
  );
}
