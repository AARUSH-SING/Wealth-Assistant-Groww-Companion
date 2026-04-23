import { ArrowRight, Sparkles } from "lucide-react";
import type { AgentInsight } from "@/lib/types";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

interface InsightCardProps {
  insight: AgentInsight;
}

const severityClass: Record<AgentInsight["severity"], string> = {
  info: "bg-info-soft text-info",
  warning: "bg-warning-soft text-warning",
  success: "bg-success-soft text-success",
};

export const InsightCard = ({ insight }: InsightCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.1 }}
    className="mx-5 rounded-2xl p-5 bg-card border border-border shadow-card"
  >
    <div className="flex items-center gap-2 mb-3">
      <span className={`h-7 w-7 grid place-items-center rounded-full ${severityClass[insight.severity]}`}>
        <Sparkles className="h-3.5 w-3.5" />
      </span>
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">AI Insight</p>
    </div>
    <h3 className="font-display text-base font-semibold text-foreground">{insight.title}</h3>
    <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{insight.summary}</p>
    {insight.cta && (
      <Link
        to="/rebalance"
        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all"
      >
        {insight.cta} <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    )}
  </motion.div>
);
