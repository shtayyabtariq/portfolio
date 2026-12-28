import { Briefcase, FolderKanban, House, type LucideIcon, Mail, UserRound } from "lucide-react";

const byName: Record<string, LucideIcon> = {
  Home: House,
  Work: FolderKanban,
  Experience: Briefcase,
  About: UserRound,
  Contact: Mail,
};

export function Mark({ name, size = 18 }: { name: string; size?: number }) {
  const Icon = byName[name] ?? House;
  return <Icon size={size} strokeWidth={1.75} aria-hidden />;
}
