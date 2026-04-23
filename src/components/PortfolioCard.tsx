import { motion } from "framer-motion";
import { ArrowUpRight, TrendingDown, TrendingUp } from "lucide-react";
import { formatINR, formatPct, formatSignedINR, timeAgo } from "@/lib/format";
import type { Portfolio } from "@/lib/types";

interface PortfolioCardProps {
  portfolio: Portfolio;
}

export const PortfolioCard = ({ portfolio }: PortfolioCardProps) => {
  const positive = portfolio.dayPnl >= 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
      className="mx-5 rounded-3xl p-6 text-primary-foreground shadow-elevated relative overflow-hidden gradient-hero"
    >
      <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
      <div className="relative">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium uppercase tracking-wider opacity-80">Portfolio Value</p>
          <span className="text-[10px] opacity-70">Updated {timeAgo(portfolio.lastUpdated)}</span>
        </div>
        <div className="mt-2 flex items-end gap-2">
          <h2 className="font-display text-4xl font-bold tracking-tight">
            {formatINR(portfolio.totalValue)}
          </h2>
        </div>
        <div className="mt-4 flex items-center gap-3">
          <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur`}>
            {positive ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
            <span className="text-sm font-semibold">
              {formatSignedINR(portfolio.dayPnl)} ({formatPct(portfolio.dayPnlPct, true)})
            </span>
          </div>
          <span className="text-xs opacity-75">today</span>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3 pt-5 border-t border-white/15">
          <Stat label="Invested" value={formatINR(portfolio.invested, { compact: true })} />
          <Stat label="Returns" value={formatSignedINR(portfolio.returns)} accent />
          <Stat label="Cash" value={formatINR(portfolio.cashAvailable, { compact: true })} />
        </div>
      </div>
    </motion.div>
  );
};

const Stat = ({ label, value, accent }: { label: string; value: string; accent?: boolean }) => (
  <div>
    <p className="text-[10px] uppercase tracking-wider opacity-70">{label}</p>
    <p className={`text-sm font-semibold mt-0.5 ${accent ? "" : "opacity-95"}`}>{value}</p>
  </div>
);
