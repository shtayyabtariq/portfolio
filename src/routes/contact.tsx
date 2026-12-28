import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check, Copy } from "lucide-react";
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
  const [copied, setCopied] = useState<"" | "done" | "failed">("");
  const [drafted, setDrafted] = useState(false);
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(note)}`;

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied("done");
    } catch {
      setCopied("failed");
    }
  }

  return (
    <Shell>
      <section className="page frame">
        <h1>What do you need solved?</h1>
        <p className="lede">{profile.contact}</p>

        <div className="contact">
          {/* Primary path: the address itself, one tap to copy. No app round-trip. */}
          <div className="direct">
            <h2>Email me directly</h2>
            <a href={`mailto:${profile.email}`} className="direct-email">
              {profile.email}
            </a>
            <button type="button" className="btn btn-primary" onClick={copyEmail}>
              {copied === "done" ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
              {copied === "done" ? "Email copied" : "Copy email"}
            </button>
            <p role="status" className="quiet">
              {copied === "failed"
                ? "Copying is blocked here. Select the address above instead."
                : ""}
            </p>
            <ul>
              <li>
                <a href={profile.phoneHref} className="text-link">
                  Call {profile.phone}
                </a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-link">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noreferrer" className="text-link">
                  GitHub
                </a>
              </li>
            </ul>
            <p className="quiet">
              Based in {profile.place} ({profile.timezone})
            </p>
          </div>

          {/* Optional convenience: compose here, opens the visitor's mail app. */}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              setDrafted(true);
              window.location.href = mailto;
            }}
          >
            <label htmlFor="note">Or draft a message here</label>
            <p id="note-help" className="quiet">
              Useful to include: the problem, the tools you use today, contract or consulting, and
              when you want to start.
            </p>
            <textarea
              id="note"
              aria-describedby="note-help"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              rows={7}
              required
            />
            <button type="submit" className="btn btn-ghost">
              Open in your email app
            </button>
            {drafted ? (
              <p role="status" className="quiet draft-fallback">
                Didn’t open? Copy my address above and paste your message in — it’s already typed
                out here.
              </p>
            ) : null}
          </form>
        </div>
      </section>
    </Shell>
  );
}
