import { Bot, Database, GitBranch, Hexagon, ScanText, Search } from "lucide-react";
import {
  siAngular,
  siApachespark,
  siDocker,
  siDotnet,
  siGithubactions,
  siHubspot,
  siKubernetes,
  siN8n,
  siPython,
  siReact,
  siRedis,
  siStripe,
  siSupabase,
  siTypescript,
} from "simple-icons";

type SimpleIcon = { path: string; hex: string; title: string };

// Real brand icons from simple-icons (crisp, brand-colored).
const SI: Record<string, SimpleIcon> = {
  "C# / .NET": siDotnet,
  ".NET": siDotnet,
  React: siReact,
  TypeScript: siTypescript,
  Angular: siAngular,
  n8n: siN8n,
  HubSpot: siHubspot,
  Stripe: siStripe,
  Redis: siRedis,
  "Synapse / Spark": siApachespark,
  Python: siPython,
  Supabase: siSupabase,
  AKS: siKubernetes,
  Kubernetes: siKubernetes,
  Docker: siDocker,
  "GitHub Actions": siGithubactions,
};

// Fetched favicons for brands not in open icon sets.
const IMG: Record<string, string> = {
  Azure: "/tech/azure.png",
  OpenAI: "/tech/openai.png",
  AWS: "/tech/aws.png",
  DocuSign: "/tech/docusign.png",
  GoHighLevel: "/tech/gohighlevel.png",
  Voiceflow: "/tech/voiceflow.png",
};

// Semantic glyphs for generic capabilities with no brand mark.
const LUCIDE: Record<string, typeof Database> = {
  "SQL Server": Database,
  "Copilot Studio": Bot,
  OCR: ScanText,
  "Azure AI Search": Search,
  "Azure DevOps": GitBranch,
};

/** Brand color, swapped to light ink when the logo is too dark for a dark UI. */
function iconColor(hex: string) {
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return lum < 0.22 ? "#e8ecf5" : `#${hex}`;
}

export function TechIcon({ name, size = 18 }: { name: string; size?: number }) {
  const si = SI[name];
  if (si) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden style={{ color: iconColor(si.hex) }}>
        <path d={si.path} fill="currentColor" />
      </svg>
    );
  }
  const img = IMG[name];
  if (img) {
    return (
      <span className="tech-img" style={{ width: size, height: size }}>
        <img src={img} alt="" loading="lazy" />
      </span>
    );
  }
  const Glyph = LUCIDE[name] ?? Hexagon;
  return <Glyph size={size} aria-hidden />;
}
