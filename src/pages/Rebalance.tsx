import { AppShell } from "@/components/AppShell";
import { Header } from "@/components/Header";
import { RebalanceCard } from "@/components/RebalanceCard";
import { usePortfolioStore } from "@/store/usePortfolioStore";
import { ALLOCATION_LABELS } from "@/lib/constants";
import type { AssetAllocation } from "@/lib/types";

const Rebalance = () => {
  const { rebalance } = usePortfolioStore();
  const keys = Object.keys(rebalance.target) as (keyof AssetAllocation)[];

  return (
    <AppShell>
      <Header title="Rebalance" subtitle="Get back on target" />

      <section className="mx-5 rounded-2xl bg-card border border-border p-5 shadow-card">
        <h3 className="font-display text-base font-semibold text-foreground mb-4">Current vs Target</h3>
        <ul className="space-y-3.5">
          {keys.map((k) => {
            const cur = rebalance.current[k] ?? 0;
            const tgt = rebalance.target[k];
            const diff = cur - tgt;
            const status = Math.abs(diff) < 1 ? "On target" : diff > 0 ? `Overweight ${diff.toFixed(1)}%` : `Underweight ${Math.abs(diff).toFixed(1)}%`;
            const tone = Math.abs(diff) < 1 ? "text-success" : diff > 0 ? "text-warning" : "text-info";
            return (
              <li key={k}>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-medium text-foreground">{ALLOCATION_LABELS[k]}</span>
                  <span className={`font-semibold ${tone}`}>{status}</span>
                </div>
                <div className="relative h-2 rounded-full bg-secondary overflow-hidden">
                  <div className="absolute top-0 h-full bg-primary/30" style={{ width: `${tgt}%` }} />
                  <div className="absolute top-0 h-full gradient-primary" style={{ width: `${cur}%` }} />
                </div>
                <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
                  <span>Current {cur.toFixed(1)}%</span>
                  <span>Target {tgt}%</span>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mx-5 mt-6">
        <h3 className="font-display text-base font-semibold text-foreground mb-3">Suggested actions</h3>
        <div className="space-y-3">
          {rebalance.actions.map((a, i) => <RebalanceCard key={i} action={a} />)}
        </div>
      </section>

      <section className="mx-5 mt-5 rounded-2xl bg-primary-soft border border-primary/30 p-4">
        <p className="text-xs text-foreground/85"><span className="font-semibold">Estimated impact: </span>{rebalance.estimatedImpact}</p>
      </section>

      <div className="mx-5 mt-6 mb-2">
        <button className="w-full py-3.5 rounded-2xl bg-primary text-primary-foreground font-semibold text-sm shadow-elevated hover:bg-primary/90 transition-smooth">
          Prepare rebalance plan
        </button>
      </div>
    </AppShell>
  );
};

export default Rebalance;
