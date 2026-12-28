import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Github, Linkedin, Menu, MessageCircle, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Mark } from "@/components/marks";
import { ScrollProgress } from "@/components/motion";
import { profile, stack } from "@/data/profile";

const links = [
  { to: "/", label: "Intro" },
  { to: "/projects", label: "Work" },
  { to: "/experience", label: "Record" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);
  const [away, setAway] = useState(false);
  const [solid, setSolid] = useState(false);
  const last = useRef(0);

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

  return (
    <div className="site">
      <a href="#content" className="skip">
        Skip to content
      </a>
      <header className={`nav ${solid || open ? "is-solid" : ""} ${away && !open ? "is-away" : ""} ${open ? "is-open" : ""}`}>
        <ScrollProgress />
        <div className="frame nav-row">
          <Link to="/" className="mark" onClick={() => setOpen(false)}>
            Tayyab Tariq
          </Link>
          <nav className="nav-links" aria-label="Primary">
            {links.map((link) => {
              const active = link.to === "/" ? pathname === "/" : pathname.startsWith(link.to);
              return (
                <Link key={link.to} to={link.to} aria-current={active ? "page" : undefined}>
                  <Mark name={link.label} size={16} />
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="nav-tools">
            <a
              className="icon-btn"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} aria-hidden />
            </a>
            <a className="icon-btn desk-only" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={18} aria-hidden />
            </a>
            <Link to="/contact" className="talk" aria-label="Let's talk">
              <MessageCircle size={16} aria-hidden />
              <span>Let’s talk</span>
            </Link>
            <ThemeToggle />
            <button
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
            <a href={profile.linkedin} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
              LinkedIn
            </a>
          </nav>
        ) : null}
      </header>
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((copy) => (
            <p key={copy}>
              {stack.map((item, index) => (
                <span key={`${copy}-${index}`}>{item}</span>
              ))}
            </p>
          ))}
        </div>
      </div>
      <main id="content">{children}</main>
      <footer className="foot">
        <div className="frame foot-row">
          <p>
            {profile.fullName} · {profile.place}
          </p>
          <p className="foot-links">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={16} aria-hidden /> LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <Github size={16} aria-hidden /> GitHub
            </a>
            <a href={profile.companyUrl} target="_blank" rel="noreferrer">
              Octacer
            </a>
            <a href={`mailto:${profile.email}`}>
              Email
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
