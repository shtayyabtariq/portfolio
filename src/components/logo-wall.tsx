import { clients } from "@/data/profile";

/**
 * Social-proof logo strip. Renders a supplied image per client when `src` is
 * set, otherwise a styled wordmark — so it looks finished before logo files
 * are added. See the `clients` array in data/profile.ts.
 */
export function LogoWall({ label = "Teams I’ve delivered for" }: { label?: string }) {
  if (clients.length === 0) return null;
  return (
    <div className="logos reveal">
      <p className="logos-label">{label}</p>
      <div className="logos-row">
        {clients.map((client) =>
          client.src ? (
            <img key={client.name} src={client.src} alt={client.name} height={27} loading="lazy" />
          ) : (
            <span key={client.name} className="wordmark">
              {client.name}
            </span>
          ),
        )}
      </div>
    </div>
  );
}
