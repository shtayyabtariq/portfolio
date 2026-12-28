import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgeCheck, GraduationCap } from "lucide-react";
import { Shell } from "@/components/shell";
import { IconTile } from "@/components/marks";
import { about, aboutChapters, profile, services } from "@/data/profile";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About · Tayyab Tariq" },
      { name: "description", content: about[0] },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <Shell>
      <section className="section">
        <div className="frame">
          <p className="kicker">Nine years · 2017–present</p>
          <h1 className="display mt-3 text-5xl">Nine years of product work</h1>
          <div className="mt-6 grid max-w-3xl gap-4">
            {about.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="lede">
                {paragraph}
              </p>
            ))}
          </div>
          <ol className="mt-10 grid gap-3">
            {aboutChapters.map((chapter) => (
              <li key={chapter.years} className="role with-icon">
                <IconTile name={chapter.title} />
                <div>
                  <p className="kicker">{chapter.years}</p>
                  <h3 className="mt-1">{chapter.title}</h3>
                  <p className="mt-2 text-sm text-muted">{chapter.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <ul className="contact-grid mt-10">
            <li className="note">
              <span className="ico">
                <GraduationCap size={20} aria-hidden />
              </span>
              <p className="mt-3">{profile.education}</p>
            </li>
            <li className="note">
              <span className="ico">
                <BadgeCheck size={20} aria-hidden />
              </span>
              <p className="mt-3">{profile.credential}</p>
            </li>
          </ul>
          <h2 className="display mt-14 text-3xl">The practice</h2>
          <ul className="mt-4">
            {services.map((service) => (
              <li key={service.title} className="role with-icon">
                <IconTile name={service.title} />
                <div>
                  <h3>{service.title}</h3>
                  <p className="text-sm text-muted">{service.description}</p>
                </div>
              </li>
            ))}
          </ul>
          <Link to="/experience" className="btn btn-ghost mt-6">
            Full record
          </Link>
        </div>
      </section>
    </Shell>
  );
}