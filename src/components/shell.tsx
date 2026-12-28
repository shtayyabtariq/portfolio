import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Github, Linkedin, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Mark } from "@/components/marks";
import { profile } from "@/data/profile";

const links = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Work" },
  { to: "/experience", label: "Experience" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);
  const [away, setAway] = useState(false);
  const [solid, setSolid] = useState(false);
  const last = useRef(0);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 8);
      setAway(y > last.current && y > 72);
      last.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="site">
      <a href="#content" className="skip">
        Skip to content
      </a>
      <header
        className={`nav ${solid || open ? "is-solid" : ""} ${away && !open ? "is-away" : ""} ${open ? "is-open" : ""}`}
      >
        <div className="frame nav-row">
          <Link to="/" className="mark" onClick={() => setOpen(false)}>
            Tayyab Tariq
          </Link>
          <nav className="nav-links" aria-label="Primary">
            {links.map((link) => {
              const active = link.to === "/" ? pathname === "/" : pathname.startsWith(link.to);
              return (
                <Link key={link.to} to={link.to} aria-current={active ? "page" : undefined}>
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="nav-tools">
            <a
              className="icon-btn desk-only"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} aria-hidden />
            </a>
            <a
              className="icon-btn desk-only"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={18} aria-hidden />
            </a>
            <Link to="/contact" className="talk" aria-label="Let's talk">
              <span>Let’s talk</span>
            </Link>
            <ThemeToggle />
            <button
              ref={menuButton}
              type="button"
              className="icon-btn menu-btn"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        {open ? (
          <nav id="mobile-nav" className="nav-mobile" aria-label="Mobile">
            {links.map((link) => {
              const active = link.to === "/" ? pathname === "/" : pathname.startsWith(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  <Mark name={link.label} size={18} />
                  {link.label}
                </Link>
              );
            })}
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
            >
              LinkedIn
            </a>
          </nav>
        ) : null}
      </header>
      <main id="content">{children}</main>
      <footer className="foot">
        <div className="frame foot-row">
          <p>
            {profile.fullName}
            <br />
            {profile.title}, {profile.place}
          </p>
          <p className="foot-links">
            <a href={`mailto:${profile.email}`}>Email</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
