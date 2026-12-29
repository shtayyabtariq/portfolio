import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Download, Github, Linkedin, Mail, Menu, X } from "lucide-react";
import { Mark, WhatsAppIcon } from "@/components/marks";
import { profile } from "@/data/profile";

// One-page site: every nav item scrolls to a section on "/".
const links = [
  { to: "/", label: "Home" },
  { to: "/", hash: "ai", label: "AI" },
  { to: "/", hash: "work", label: "Work" },
  { to: "/", hash: "experience", label: "Experience" },
  { to: "/", hash: "about", label: "About" },
  { to: "/", hash: "contact", label: "Contact" },
] as const;

/**
 * Active-state rules for the nav. Hash links (AI) highlight only at their hash;
 * Home highlights only at exact "/" with no hash; everything else uses the
 * default fuzzy match so sub-routes (e.g. /projects/$slug) keep "Work" lit.
 */
function activeOptionsFor(to: string, hash?: string) {
  if (hash) return { includeHash: true } as const;
  if (to === "/") return { exact: true, includeHash: true } as const;
  return undefined;
}

export function Shell({ children }: { children: React.ReactNode }) {
  const hash = useRouterState({ select: (state) => state.location.hash });
  const [open, setOpen] = useState(false);
  const [away, setAway] = useState(false);
  const [solid, setSolid] = useState(false);
  const last = useRef(0);
  const menuButton = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  // Anchor nav on a one-page SPA: pushState changes the hash but doesn't
  // trigger the browser's native scroll, so do it ourselves.
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash);
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() =>
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }),
    );
  }, [hash]);

  // Scroll-reveal: add .is-in as elements enter. Gated by .anim-ready so it is
  // a no-op under reduced motion (elements already render fully visible).
  useEffect(() => {
    if (!document.documentElement.classList.contains("anim-ready")) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    document.querySelectorAll(".reveal:not(.is-in)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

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
        return;
      }
      if (event.key !== "Tab") return;
      const header = headerRef.current;
      if (!header) return;
      // Trap Tab within the header while the mobile menu is open. offsetParent
      // filters out display:none items (the desktop-only links/icons).
      const focusable = Array.from(
        header.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const activeLast = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        activeLast.focus();
      } else if (!event.shiftKey && document.activeElement === activeLast) {
        event.preventDefault();
        first.focus();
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
        ref={headerRef}
        className={`nav ${solid || open ? "is-solid" : ""} ${away && !open ? "is-away" : ""} ${open ? "is-open" : ""}`}
      >
        <div className="frame nav-row">
          <Link to="/" className="mark" onClick={() => setOpen(false)}>
            Tayyab Tariq
          </Link>
          <nav className="nav-links" aria-label="Primary">
            {links.map((link) => {
              const hash = "hash" in link ? link.hash : undefined;
              return (
                <Link
                  key={link.label}
                  to={link.to}
                  hash={hash}
                  activeOptions={activeOptionsFor(link.to, hash)}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="nav-tools">
            <a
              className="icon-btn wa-btn"
              href={profile.whatsapp}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat on WhatsApp"
            >
              <WhatsAppIcon size={19} />
            </a>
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
            <a
              className="icon-btn desk-only"
              href={profile.resume}
              download
              title="Download résumé"
              aria-label="Download résumé"
            >
              <Download size={18} aria-hidden />
            </a>
            <Link to="/" hash="contact" className="talk" aria-label="Let's talk">
              <span>Let’s talk</span>
            </Link>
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
              const hash = "hash" in link ? link.hash : undefined;
              return (
                <Link
                  key={link.label}
                  to={link.to}
                  hash={hash}
                  activeOptions={activeOptionsFor(link.to, hash)}
                  onClick={() => setOpen(false)}
                >
                  <Mark name={link.label} size={18} />
                  {link.label}
                </Link>
              );
            })}
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
            >
              <WhatsAppIcon size={18} />
              WhatsApp
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
            >
              LinkedIn
            </a>
            <a href={profile.resume} download onClick={() => setOpen(false)}>
              <Download size={18} aria-hidden />
              Download résumé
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
            <a href={`mailto:${profile.email}`}>
              <Mail size={16} aria-hidden />
              Email
            </a>
            <a href={profile.whatsapp} target="_blank" rel="noreferrer">
              <WhatsAppIcon size={16} />
              WhatsApp
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={16} aria-hidden />
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <Github size={16} aria-hidden />
              GitHub
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
