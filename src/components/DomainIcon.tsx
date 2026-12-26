import {
  Code2,
  Network,
  Shield,
  Server,
  Database,
  Cpu,
  Brain,
  Cloud,
  Monitor,
  type LucideIcon,
} from "lucide-react";
import type { DomainItem } from "@/content/site";

export const domainIcons: Record<DomainItem["icon"], LucideIcon> = {
  code: Code2,
  network: Network,
  shield: Shield,
  server: Server,
  database: Database,
  cpu: Cpu,
  brain: Brain,
  cloud: Cloud,
  monitor: Monitor,
};
