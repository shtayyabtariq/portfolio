import { clients } from "@/data/profile";

/** Up to two initials from a company name, for the monogram tile. */
function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

/** Official Microsoft four-square symbol. */
function MicrosoftLogo() {
  return (
    <svg viewBox="0 0 23 23" width="20" height="20" aria-hidden>
      <rect x="1" y="1" width="10" height="10" fill="#F25022" />
      <rect x="12" y="1" width="10" height="10" fill="#7FBA00" />
      <rect x="1" y="12" width="10" height="10" fill="#00A4EF" />
      <rect x="12" y="12" width="10" height="10" fill="#FFB900" />
    </svg>
  );
}

/** Known brand marks we can render legitimately without a supplied file. */
const brandMarks: Partial<Record<string, () => React.ReactElement>> = {
  Microsoft: MicrosoftLogo,
};

/**
 * Social-proof logo strip. Renders a supplied image per client when `src` is
 * set, otherwise a styled wordmark — so it looks finished before logo files
 * are added. See the `clients` array in data/profile.ts.
 */
export function LogoWall({ label = "Teams I’ve delivered for" }: { label?: string }) {
  if (clients.length === 0) return null;
  return (
    <div className="logos">
      <p className="logos-label">{label}</p>
      <div className="logos-row">
        {clients.map((client) => {
          const Brand = brandMarks[client.name];
          const mark = client.src ? (
            <img src={client.src} alt="" loading="lazy" />
          ) : Brand ? (
            <Brand />
          ) : null;
          return (
            <span key={client.name} className="logo-chip">
              <span className={mark ? "logo-mark logo-mark-brand" : "logo-mark"} aria-hidden>
                {mark ?? initials(client.name)}
              </span>
              <span className="wordmark">{client.name}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
