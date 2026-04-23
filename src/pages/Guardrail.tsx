import { AppShell } from "@/components/AppShell";
import { Header } from "@/components/Header";
import { RiskFlagCard } from "@/components/RiskFlagCard";
import { usePortfolioStore } from "@/store/usePortfolioStore";
import { ShieldCheck } from "lucide-react";

const Guardrail = () => {
  const { guardrails } = usePortfolioStore();
  return (
    <AppShell>
      <Header title="Safety check" subtitle="Looking out for you" />
      <div className="px-5 mb-3">
        <div className="rounded-2xl p-4 bg-success-soft border border-success/30 flex items-start gap-3">
          <ShieldCheck className="h-5 w-5 text-success shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-foreground">Guardrails are active</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              We'll quietly check on your investing patterns and only step in when something deserves a second look.
            </p>
          </div>
        </div>
      </div>
      <div className="px-5 space-y-4">
        {guardrails.length === 0 ? (
          <div className="text-center py-12 text-sm text-muted-foreground">No risk flags right now. You're on track. 🌱</div>
        ) : (
          guardrails.map((g) => <RiskFlagCard key={g.id} event={g} />)
        )}
      </div>
    </AppShell>
  );
};

export default Guardrail;
