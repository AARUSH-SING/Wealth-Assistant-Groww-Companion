import { ShieldAlert, BookOpen, ArrowRight } from "lucide-react";
import type { GuardrailEvent, RiskBadge } from "@/lib/types";

interface RiskFlagCardProps {
  event: GuardrailEvent;
}

const sevColor: Record<RiskBadge, string> = {
  Low: "bg-info-soft text-info",
  Moderate: "bg-warning-soft text-warning",
  High: "bg-destructive-soft text-destructive",
};

export const RiskFlagCard = ({ event }: RiskFlagCardProps) => (
  <article className="rounded-2xl bg-card border border-border p-5 shadow-card">
    <header className="flex items-start gap-3">
      <span className={`h-10 w-10 rounded-xl grid place-items-center ${sevColor[event.severity]}`}>
        <ShieldAlert className="h-5 w-5" />
      </span>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <h3 className="font-display text-base font-semibold text-foreground">{event.title}</h3>
        </div>
        <span className={`mt-1 inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${sevColor[event.severity]}`}>
          {event.severity} risk
        </span>
      </div>
    </header>

    <p className="text-sm text-foreground/85 mt-3 leading-relaxed">{event.message}</p>

    <div className="mt-4 p-3 rounded-xl bg-secondary">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1.5">
        <BookOpen className="h-3 w-3" /> Learn more
      </p>
      <ul className="space-y-1.5">
        {event.educationLinks.map((l, i) => (
          <li key={i} className="text-xs text-foreground/80 flex items-center justify-between">
            <span>{l}</span>
            <ArrowRight className="h-3 w-3 text-primary" />
          </li>
        ))}
      </ul>
    </div>

    <div className="mt-4 grid grid-cols-2 gap-2.5">
      <button className="py-2.5 rounded-xl border border-border text-sm font-semibold text-foreground hover:bg-secondary transition-smooth">
        Continue carefully
      </button>
      <button className="py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-smooth">
        Learn before proceeding
      </button>
    </div>
  </article>
);
