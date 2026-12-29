import { TechIcon } from "@/components/tech-icon";

// Curated highlight of the core stack — Azure first, per request.
const STACK: { name: string; label?: string }[] = [
  { name: "Azure" },
  { name: "OpenAI" },
  { name: "C# / .NET", label: ".NET" },
  { name: "React" },
  { name: "TypeScript" },
  { name: "Angular" },
  { name: "Python" },
  { name: "Redis" },
  { name: "Docker" },
  { name: "AKS", label: "Kubernetes" },
  { name: "GitHub Actions" },
  { name: "n8n" },
  { name: "Supabase" },
  { name: "Stripe" },
];

export function StackPanel() {
  return (
    <aside className="stack-panel" aria-labelledby="stack-panel-title">
      <h2 id="stack-panel-title">Stack</h2>
      <ul className="stack-grid">
        {STACK.map((item) => (
          <li className="stack-item" key={item.name}>
            <TechIcon name={item.name} size={20} />
            <span>{item.label ?? item.name}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
