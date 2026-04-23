import { TrendingDown, TrendingUp } from "lucide-react";
import { formatINR, formatPct } from "@/lib/format";
import type { Holding } from "@/lib/types";

interface HoldingRowProps {
  holding: Holding;
}

export const HoldingRow = ({ holding }: HoldingRowProps) => {
  const positive = holding.dayChangePct >= 0;
  return (
    <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-card hover:bg-card-muted transition-smooth">
      <div className="h-10 w-10 rounded-xl grid place-items-center bg-primary-soft text-primary font-display font-bold text-sm shrink-0">
        {holding.symbol.slice(0, 2)}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-foreground truncate">{holding.name}</p>
        <p className="text-[11px] text-muted-foreground">
          {holding.assetType} · {holding.weightPct.toFixed(1)}%
        </p>
      </div>
      <div className="text-right">
        <p className="text-sm font-semibold text-foreground">{formatINR(holding.marketValue, { compact: true })}</p>
        <p className={`text-[11px] font-medium flex items-center justify-end gap-0.5 ${positive ? "text-success" : "text-destructive"}`}>
          {positive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
          {formatPct(holding.dayChangePct, true)}
        </p>
      </div>
    </div>
  );
};
