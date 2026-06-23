import {
  Boxes,
  CloudCog,
  DatabaseZap,
  GitBranch,
  Gauge,
  MoveRight,
} from "lucide-react";

const icons = [Boxes, MoveRight, CloudCog, DatabaseZap, GitBranch, Gauge];

export function CapabilityIcon({ index }: { index: number }) {
  const Icon = icons[index % icons.length];
  return <Icon aria-hidden="true" />;
}
