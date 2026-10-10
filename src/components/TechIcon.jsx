import React from "react";
import {
  FileCode,
  Palette,
  Code2,
  Atom,
  Boxes,
  Wind,
  Smartphone,
  Server,
  Cpu,
  ArrowLeftRight,
  Database,
  Workflow,
  TableProperties,
  GitBranch,
  FolderGit2,
  Terminal,
  Sparkles,
  Layers,
  Layout,
  Network,
  Rocket,
  Globe,
  CheckCircle2,
  Briefcase,
  HelpCircle
} from "lucide-react";
import { FigmaIcon } from "./SocialIcons";

const iconMap = {
  FileCode,
  Palette,
  Code: Code2,
  Atom,
  Boxes,
  Wind,
  Smartphone,
  Server,
  Cpu,
  ArrowLeftRight,
  Database,
  DatabaseZap: Database,
  Workflow,
  TableProperties,
  GitBranch,
  FolderGit2,
  Terminal,
  Figma: FigmaIcon,
  Sparkles,
  Layers,
  Layout,
  Network,
  Rocket,
  Globe,
  CheckCircle: CheckCircle2,
  Briefcase
};

export default function TechIcon({ name, size = 20, className = "" }) {
  const IconComponent = iconMap[name] || HelpCircle;
  return <IconComponent size={size} className={className} />;
}
