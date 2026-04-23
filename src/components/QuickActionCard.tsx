import { Link } from "react-router-dom";
import type { LucideIcon } from "lucide-react";

interface QuickActionCardProps {
  icon: LucideIcon;
  label: string;
  to: string;
}

export const QuickActionCard = ({ icon: Icon, label, to }: QuickActionCardProps) => (
  <Link
    to={to}
    className="flex flex-col items-center justify-center gap-2 p-4 rounded-2xl bg-card border border-border hover:border-primary/40 hover:shadow-card transition-smooth min-w-[88px]"
  >
    <span className="h-10 w-10 grid place-items-center rounded-xl bg-primary-soft text-primary">
      <Icon className="h-5 w-5" />
    </span>
    <span className="text-[11px] font-medium text-foreground text-center leading-tight">{label}</span>
  </Link>
);
