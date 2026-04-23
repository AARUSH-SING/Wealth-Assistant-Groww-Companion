import { Header } from "@/components/Header";
import { PortfolioCard } from "@/components/PortfolioCard";
import { InsightCard } from "@/components/InsightCard";
import { AllocationChart } from "@/components/AllocationChart";
import { HoldingRow } from "@/components/HoldingRow";
import { QuickActionCard } from "@/components/QuickActionCard";
import { AppShell } from "@/components/AppShell";
import { usePortfolioStore } from "@/store/usePortfolioStore";
import { Activity, PieChart, Sparkles, Wallet } from "lucide-react";
import { Link } from "react-router-dom";
import { formatINR } from "@/lib/format";

const Index = () => {
  const { portfolio, insights } = usePortfolioStore();

  return (
    <AppShell>
      <Header />
      <PortfolioCard portfolio={portfolio} />

      <section className="mt-6 px-5">
        <div className="flex gap-2.5 overflow-x-auto no-scrollbar -mx-5 px-5 pb-1">
          <QuickActionCard icon={PieChart} label="Analyze portfolio" to="/portfolio" />
          <QuickActionCard icon={Wallet} label="Invest surplus" to="/chat" />
          <QuickActionCard icon={Activity} label="Market mood" to="/market-mood" />
          <QuickActionCard icon={Sparkles} label="Rebalance" to="/rebalance" />
        </div>
      </section>

      <div className="mt-6">
        {insights.map((i) => (
          <InsightCard key={i.id} insight={i} />
        ))}
      </div>

      <section className="mt-7 px-5">
        <div className="rounded-2xl bg-card border border-border p-5 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-base font-semibold text-foreground">Allocation</h3>
            <Link to="/portfolio" className="text-xs font-semibold text-primary">View details</Link>
          </div>
          <AllocationChart
            allocation={portfolio.allocation}
            centerLabel="Total"
            centerValue={formatINR(portfolio.totalValue, { compact: true })}
          />
        </div>
      </section>

      <section className="mt-7 px-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-display text-base font-semibold text-foreground">Top holdings</h3>
          <Link to="/portfolio" className="text-xs font-semibold text-primary">See all</Link>
        </div>
        <div className="space-y-2">
          {portfolio.holdings.slice(0, 5).map((h) => (
            <HoldingRow key={h.id} holding={h} />
          ))}
        </div>
      </section>
    </AppShell>
  );
};

export default Index;
