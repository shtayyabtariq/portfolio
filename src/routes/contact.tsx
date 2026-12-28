import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { Shell } from "@/components/shell";
import { profile } from "@/data/profile";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [{ title: "Contact · Tayyab Tariq" }, { name: "description", content: profile.contact }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [note, setNote] = useState("");
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(note)}`;

  return (
    <Shell>
      <section className="section">
        <div className="frame">
          <p className="kicker">Contact</p>
          <h1 className="display mt-3 text-5xl">What do you need solved?</h1>
          <p className="lede mt-4">{profile.contact}</p>

          <p className="hero-note">
            Available as a contractor or consultant · {profile.place} ({profile.timezone})
          </p>

          <form
            className="note mt-8 max-w-2xl"
            onSubmit={(event) => {
              event.preventDefault();
              window.location.href = mailto;
            }}
          >
            <label htmlFor="note" className="font-medium">
              Your message
            </label>
            <p id="note-help" className="mt-1 text-sm text-muted">
              Useful to include: the problem, the tools you use today, contract or consulting, and
              when you want to start.
            </p>
            <textarea
              id="note"
              aria-describedby="note-help"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              rows={5}
              className="field"
              required
            />
            <button type="submit" className="btn btn-primary mt-4">
              <Mail size={16} aria-hidden /> Continue in your email app
            </button>
          </form>

          <h2 className="display mt-14 text-3xl">Or reach me directly</h2>
          <div className="contact-grid mt-6">
            <a href={`mailto:${profile.email}`}>
              <span className="ico">
                <Mail size={20} aria-hidden />
              </span>
              <small>Email</small>
              <span className="mt-1 block">{profile.email}</span>
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <span className="ico">
                <Linkedin size={20} aria-hidden />
              </span>
              <small>LinkedIn</small>
              <span className="mt-1 block">tayyab-tariq</span>
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <span className="ico">
                <Github size={20} aria-hidden />
              </span>
              <small>GitHub</small>
              <span className="mt-1 block">shtayyabtariq</span>
            </a>
            <a href={profile.phoneHref}>
              <span className="ico">
                <Phone size={20} aria-hidden />
              </span>
              <small>Phone</small>
              <span className="mt-1 block">{profile.phone}</span>
            </a>
          </div>
        </div>
      </section>
    </Shell>
  );
}
