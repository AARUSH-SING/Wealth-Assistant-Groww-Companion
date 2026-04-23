import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { RebalanceAction } from "@/lib/types";
import { formatINR } from "@/lib/format";

interface RebalanceCardProps {
  action: RebalanceAction;
}

export const RebalanceCard = ({ action }: RebalanceCardProps) => {
  const isBuy = action.action === "Buy";
  return (
    <div className="rounded-2xl border border-border p-4 bg-card flex items-start gap-3">
      <div
        className={`h-10 w-10 rounded-xl grid place-items-center shrink-0 ${
          isBuy ? "bg-success-soft text-success" : "bg-warning-soft text-warning"
        }`}
      >
        {isBuy ? <ArrowUpRight className="h-5 w-5" /> : <ArrowDownRight className="h-5 w-5" />}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-semibold text-foreground">
            {action.action} {action.bucket}
          </p>
          <span className={`text-sm font-semibold ${isBuy ? "text-success" : "text-warning"}`}>
            {formatINR(action.amount)}
          </span>
        </div>
        <p className="text-xs text-muted-foreground mt-1">{action.reason}</p>
      </div>
    </div>
  );
};
