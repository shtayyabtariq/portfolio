import {
  Bot,
  Briefcase,
  Cloud,
  Database,
  FileSearch,
  FolderKanban,
  GitPullRequest,
  House,
  Inbox,
  Layers,
  type LucideIcon,
  Mail,
  MessageSquare,
  PanelsTopLeft,
  Plug,
  Sparkles,
  UserRound,
  Users,
  Workflow,
} from "lucide-react";

const byName: Record<string, LucideIcon> = {
  Home: House,
  Work: FolderKanban,
  Experience: Briefcase,
  About: UserRound,
  Contact: Mail,
  "Full-stack products": PanelsTopLeft,
  "AI assistants and document AI": Sparkles,
  "AI assistants": MessageSquare,
  "Document AI": FileSearch,
  "Automation and CRM": Workflow,
  "Data and search": Database,
  "Cloud and releases": Cloud,
  "Technical leadership": Users,
  "Developer tools": GitPullRequest,
  Integrations: Plug,
  "Scalable products": Layers,
  "AI Dev Factory": Bot,
  "AI assistants and automation": Workflow,
  "Customer-facing delivery": Users,
};

export function Mark({ name, size = 18 }: { name: string; size?: number }) {
  const Icon = byName[name] ?? Inbox;
  return <Icon size={size} strokeWidth={1.75} aria-hidden />;
}

export function IconTile({ name }: { name: string }) {
  return (
    <span className="ico">
      <Mark name={name} size={20} />
    </span>
  );
}
