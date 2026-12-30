import {
  Atom,
  BarChart3,
  Bell,
  Boxes,
  BrainCircuit,
  Cloud,
  Code,
  Code2,
  Coffee,
  Cpu,
  Database,
  FileCode,
  Flame,
  GitBranch,
  Github,
  Globe,
  HardDrive,
  Languages,
  Layers,
  Layout,
  Link2,
  Network,
  Palette,
  Server,
  ShieldCheck,
  Sparkles,
  Table2,
  Terminal,
  Webhook,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  Atom,
  BarChart3,
  Bell,
  Boxes,
  BrainCircuit,
  Cloud,
  Code,
  Code2,
  Coffee,
  Cpu,
  Database,
  FileCode,
  Flame,
  GitBranch,
  Github,
  Globe,
  HardDrive,
  Languages,
  Layers,
  Layout,
  Link2,
  Network,
  Palette,
  Server,
  ShieldCheck,
  Sparkles,
  Table2,
  Terminal,
  Webhook,
  Workflow,
  Wrench,
};

export const AVAILABLE_ICON_NAMES = Object.keys(ICON_MAP);

interface SkillIconProps {
  name: string;
  className?: string;
}

export function SkillIcon({ name, className = "w-4 h-4" }: SkillIconProps) {
  const IconComponent = ICON_MAP[name] ?? Code2;
  return <IconComponent className={className} aria-hidden="true" />;
}
