import { ArrowRight, TrendingDown, TrendingUp, Minus } from "lucide-react";
import type { MarketMoodSummary } from "@/lib/types";
import { motion } from "framer-motion";

interface MarketMoodCardProps {
  mood: MarketMoodSummary;
  expanded?: boolean;
}

const sentimentMap = {
  Bullish: { icon: TrendingUp, class: "bg-success-soft text-success" },
  Neutral: { icon: Minus, class: "bg-info-soft text-info" },
  Cautious: { icon: TrendingDown, class: "bg-warning-soft text-warning" },
} as const;

export const MarketMoodCard = ({ mood, expanded }: MarketMoodCardProps) => {
  const { icon: Icon, class: cls } = sentimentMap[mood.sentiment];

  return (
    <motion.article
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl bg-card border border-border p-5 shadow-card"
    >
      <header className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{mood.symbol}</p>
          <h3 className="font-display text-base font-semibold text-foreground">{mood.name}</h3>
        </div>
        <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${cls}`}>
          <Icon className="h-3.5 w-3.5" /> {mood.sentiment}
        </span>
      </header>

      <p className="text-sm text-foreground/85 mt-3 leading-relaxed">{mood.summary}</p>

      {expanded && (
        <>
          <div className="grid grid-cols-3 gap-3 mt-4 p-3 rounded-xl bg-secondary">
            <Indicator label="RSI" value={mood.indicators.rsi.toString()} />
            <Indicator label="MACD" value={mood.indicators.macd} />
            <Indicator label="Trend" value={mood.indicators.trend} />
          </div>

          <div className="mt-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-2">Latest News</p>
            <ul className="space-y-1.5">
              {mood.news.map((n, i) => (
                <li key={i} className="text-xs text-foreground/80 flex gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}

      <button className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:gap-2.5 transition-all">
        Open full analysis <ArrowRight className="h-3 w-3" />
      </button>
    </motion.article>
  );
};

const Indicator = ({ label, value }: { label: string; value: string }) => (
  <div className="text-center">
    <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
    <p className="text-sm font-semibold text-foreground mt-0.5">{value}</p>
  </div>
);
