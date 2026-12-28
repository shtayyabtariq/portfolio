import type { Flow } from "@/data/profile";

/** The path a request takes through a system. Reads as an ordered list without styles. */
export function FlowMap({ flow, compact = false }: { flow: Flow; compact?: boolean }) {
  return (
    <div className={compact ? "flow flow-compact" : "flow"}>
      <ol>
        {flow.steps.map((step) => (
          <li key={step.name}>
            <strong>{step.name}</strong>
            <span>{step.does}</span>
          </li>
        ))}
      </ol>
      <p className="flow-guard">{flow.safeguard}</p>
    </div>
  );
}
