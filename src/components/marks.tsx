import {
  Bot,
  Boxes,
  Braces,
  Briefcase,
  Building2,
  Cloud,
  Code2,
  Container,
  CreditCard,
  Database,
  FileCode,
  FileSearch,
  FileSignature,
  FolderKanban,
  GitBranch,
  GitPullRequest,
  House,
  Inbox,
  Layers,
  type LucideIcon,
  Mail,
  MessageCircle,
  MessageSquare,
  PanelsTopLeft,
  Search,
  Server,
  ShoppingBag,
  Sparkles,
  UserRound,
  Workflow,
} from "lucide-react";

const byName: Record<string, LucideIcon> = {
  Intro: House,
  Work: FolderKanban,
  Record: Briefcase,
  About: UserRound,
  Contact: Mail,
  All: Layers,
  "Full stack": Layers,
  Delivery: Briefcase,
  Automation: Workflow,
  "AI engineering": Sparkles,
  "AI development setup": Sparkles,
  "Product setup": PanelsTopLeft,
  "Automation setup": Workflow,
  AI: Sparkles,
  "Cloud engineering": Cloud,
  Applications: PanelsTopLeft,
  "Operating products": ShoppingBag,
  "Senior engineering": Briefcase,
  "Microsoft platforms": Cloud,
  "Delivery and consulting": Sparkles,
  "Conversational AI": MessageSquare,
  "Document AI": FileSearch,
  "Developer tools": GitPullRequest,
  "Enterprise AI": Bot,
  Commerce: ShoppingBag,
  SaaS: Building2,
  Octacer: Building2,
};

const byTool: Record<string, LucideIcon> = {
  "C#": Code2,
  ".NET": Code2,
  ".NET 8": Code2,
  ".NET Framework": Code2,
  "ASP.NET Core": Code2,
  React: Boxes,
  TypeScript: FileCode,
  Angular: PanelsTopLeft,
  "Node.js": Server,
  Azure: Cloud,
  "Azure Functions": Cloud,
  "Azure DevOps": GitBranch,
  "Azure AI Search": Search,
  "Azure Storage": Database,
  AKS: Container,
  AWS: Cloud,
  S3: Database,
  Docker: Container,
  "SQL Server": Database,
  Redis: Database,
  Firebase: Database,
  Firestore: Database,
  Supabase: Database,
  OpenAI: Bot,
  "Copilot Studio": Sparkles,
  "Claude Code": Sparkles,
  Stripe: CreditCard,
  HubSpot: Building2,
  DocuSign: FileSignature,
  "WhatsApp Cloud API": MessageCircle,
  n8n: Workflow,
  "n8n Cloud": Workflow,
  "GitHub Actions": GitBranch,
  Playwright: Search,
};

export function ToolIcon({ name }: { name: string }) {
  const Icon = byTool[name] ?? Braces;
  return (
    <span className="ico">
      <Icon size={22} strokeWidth={1.75} aria-hidden />
    </span>
  );
}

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
