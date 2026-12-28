import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { Shell } from "@/components/shell";
import { profile } from "@/data/profile";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Hire · Tayyab Tariq" },
      { name: "description", content: profile.contact },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [note, setNote] = useState(
    "Hello Tayyab — we need a contractor or a consultant. The work is …, the stack is …, and the dates are ….",
  );
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent("Contract or consultancy")}&body=${encodeURIComponent(note)}`;

  return (
    <Shell>
      <section className="section">
        <div className="frame">
          <p className="kicker">Engagements</p>
          <h1 className="display mt-3 text-5xl">Contract or consultancy</h1>
          <p className="lede mt-4">{profile.contact}</p>

          <div className="contact-grid mt-10">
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

          <form
            className="note mt-8 max-w-2xl"
            onSubmit={(event) => {
              event.preventDefault();
              window.location.href = mailto;
            }}
          >
            <label htmlFor="note" className="text-sm text-muted">
              Note
            </label>
            <textarea id="note" value={note} onChange={(event) => setNote(event.target.value)} rows={5} className="field" />
            <button type="submit" className="btn btn-primary mt-4">
              <Mail size={16} aria-hidden /> Open email
            </button>
          </form>
        </div>
      </section>
    </Shell>
  );
}
