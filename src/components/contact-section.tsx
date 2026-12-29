import { useState } from "react";
import { Check, Copy, Download, Github, Linkedin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/marks";
import { profile } from "@/data/profile";

/** Contact block, used as a section on the one-page home. */
export function ContactSection() {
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
    <section id="contact" className="section frame" aria-labelledby="contact-title">
      <p className="kicker">// contact</p>
      <h2 id="contact-title">What do you need solved?</h2>
      <p className="lede">{profile.contact}</p>

      <div className="contact reveal">
        <div className="direct">
          <h3>Email me directly</h3>
          <a href={`mailto:${profile.email}`} className="direct-email">
            {profile.email}
          </a>
          <div className="direct-actions">
            <button type="button" className="btn btn-primary" onClick={copyEmail}>
              {copied === "done" ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
              {copied === "done" ? "Email copied" : "Copy email"}
            </button>
            <a href={profile.resume} download className="btn btn-ghost">
              <Download size={18} aria-hidden />
              Download résumé
            </a>
          </div>
          <p role="status" className="quiet">
            {copied === "failed"
              ? "Copying is blocked here. Select the address above instead."
              : ""}
          </p>
          <ul>
            <li>
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="text-link icon-link"
              >
                <WhatsAppIcon size={16} />
                Chat on WhatsApp
              </a>
            </li>
            <li>
              <a href={profile.phoneHref} className="text-link icon-link">
                <Phone size={16} aria-hidden />
                Call {profile.phone}
              </a>
            </li>
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-link icon-link"
              >
                <Linkedin size={16} aria-hidden />
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="text-link icon-link"
              >
                <Github size={16} aria-hidden />
                GitHub
              </a>
            </li>
          </ul>
          <p className="quiet">
            Based in {profile.place} ({profile.timezone})
          </p>
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            setDrafted(true);
            window.location.href = mailto;
          }}
        >
          <label htmlFor="note">Or draft a message here</label>
          <p id="note-help" className="quiet">
            Useful to include: the problem, the tools you use today, contract or consulting, and when
            you want to start.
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
              Didn’t open? Copy my address above and paste your message in — it’s already typed out
              here.
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
