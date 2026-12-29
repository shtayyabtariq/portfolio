import {
  siAngular,
  siDocker,
  siDotnet,
  siGithubactions,
  siKubernetes,
  siN8n,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siRedis,
  siSupabase,
  siTypescript,
} from "simple-icons";

// Real brand icons for the core stack. (OpenAI, Azure, AWS and C# aren't in
// open icon sets, so they live in the detailed "stack" section further down.)
const STACK = [
  siDotnet,
  siReact,
  siTypescript,
  siAngular,
  siNodedotjs,
  siPython,
  siPostgresql,
  siRedis,
  siDocker,
  siKubernetes,
  siGithubactions,
  siN8n,
  siSupabase,
];

/** Brand color, swapped to light ink when the logo is too dark for the panel. */
function iconColor(hex: string) {
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return lum < 0.22 ? "#e8ecf5" : `#${hex}`;
}

export function StackPanel() {
  return (
    <aside className="stack-panel" aria-labelledby="stack-panel-title">
      <h2 id="stack-panel-title">Stack</h2>
      <ul className="stack-grid">
        {STACK.map((icon) => (
          <li className="stack-item" key={icon.title}>
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              aria-hidden
              style={{ color: iconColor(icon.hex) }}
            >
              <path d={icon.path} fill="currentColor" />
            </svg>
            <span>{icon.title}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
