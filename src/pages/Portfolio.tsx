import { AppShell } from "@/components/AppShell";
import { Header } from "@/components/Header";
import { AllocationChart } from "@/components/AllocationChart";
import { HoldingRow } from "@/components/HoldingRow";
import { usePortfolioStore } from "@/store/usePortfolioStore";
import { formatINR, formatPct, formatSignedINR } from "@/lib/format";
import { ShieldAlert, Sparkles, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

const Portfolio = () => {
  const { portfolio } = usePortfolioStore();
  const riskScore = 6.4;
  const diversification = 6.8;

  // Sector allocation derived from holdings
  const sectorMap = portfolio.holdings.reduce<Record<string, number>>((acc, h) => {
    acc[h.sector] = (acc[h.sector] ?? 0) + h.marketValue;
    return acc;
  }, {});
  const sectorEntries = Object.entries(sectorMap).sort((a, b) => b[1] - a[1]);
  const total = sectorEntries.reduce((s, [, v]) => s + v, 0);

  return (
    <AppShell>
      <Header title="Portfolio Insights" subtitle="Deep dive into your money" />

      <section className="mx-5 mt-2 grid grid-cols-2 gap-3">
        <Stat label="Total value" value={formatINR(portfolio.totalValue, { compact: true })} accent />
        <Stat label="Invested" value={formatINR(portfolio.invested, { compact: true })} />
        <Stat label="Returns" value={formatSignedINR(portfolio.returns)} positive />
        <Stat label="Returns %" value={formatPct(portfolio.returnsPct, true)} positive />
      </section>

      <section className="mx-5 mt-5 grid grid-cols-2 gap-3">
        <ScoreCard label="Risk score" score={riskScore} icon={ShieldAlert} tone="warning" />
        <ScoreCard label="Diversification" score={diversification} icon={Sparkles} tone="info" />
      </section>

      <section className="mx-5 mt-6 rounded-2xl bg-card border border-border p-5 shadow-card">
        <h3 className="font-display text-base font-semibold text-foreground mb-4">Asset allocation</h3>
        <AllocationChart allocation={portfolio.allocation} />
      </section>

      <section className="mx-5 mt-5 rounded-2xl bg-card border border-border p-5 shadow-card">
        <h3 className="font-display text-base font-semibold text-foreground mb-3">Sector exposure</h3>
        <ul className="space-y-2.5">
          {sectorEntries.map(([sector, value]) => {
            const pct = (value / total) * 100;
            return (
              <li key={sector}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-medium text-foreground">{sector}</span>
                  <span className="text-muted-foreground">{pct.toFixed(1)}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                  <div className="h-full gradient-primary" style={{ width: `${pct}%` }} />
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mx-5 mt-5 rounded-2xl bg-warning-soft border border-warning/30 p-5">
        <div className="flex gap-3">
          <ShieldAlert className="h-5 w-5 text-warning shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-foreground">Top concentration risk</h4>
            <p className="text-xs text-foreground/80 mt-1">
              HDFC Bank (24.9%) + Reliance (19.1%) account for 44% of equity. Consider diversifying single-stock exposure below 35%.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-5 mt-5 rounded-2xl bg-card border border-border p-5 shadow-card">
        <h3 className="font-display text-base font-semibold text-foreground mb-2">Recommended actions</h3>
        <ul className="space-y-2 text-sm text-foreground/85">
          <li className="flex gap-2"><TrendingUp className="h-4 w-4 text-primary shrink-0 mt-0.5" /> Add a short-duration debt fund to reduce volatility.</li>
          <li className="flex gap-2"><TrendingUp className="h-4 w-4 text-primary shrink-0 mt-0.5" /> Trim small-cap exposure by ~5% to align with target.</li>
          <li className="flex gap-2"><TrendingUp className="h-4 w-4 text-primary shrink-0 mt-0.5" /> Diversify IT exposure beyond TCS + Infosys.</li>
        </ul>
        <Link to="/rebalance" className="mt-4 inline-block w-full text-center py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-smooth">
          Prepare rebalance plan
        </Link>
      </section>

      <section className="mx-5 mt-6 mb-4">
        <h3 className="font-display text-base font-semibold text-foreground mb-3">All holdings</h3>
        <div className="space-y-2">
          {portfolio.holdings.map((h) => <HoldingRow key={h.id} holding={h} />)}
        </div>
      </section>
    </AppShell>
  );
};

const Stat = ({ label, value, accent, positive }: { label: string; value: string; accent?: boolean; positive?: boolean }) => (
  <div className={`rounded-2xl p-4 border ${accent ? "border-primary/30 bg-primary-soft" : "border-border bg-card"}`}>
    <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</p>
    <p className={`font-display text-lg font-semibold mt-1 ${positive ? "text-success" : "text-foreground"}`}>{value}</p>
  </div>
);

const ScoreCard = ({ label, score, icon: Icon, tone }: { label: string; score: number; icon: React.ElementType; tone: "warning" | "info" }) => (
  <div className="rounded-2xl bg-card border border-border p-4">
    <div className="flex items-center gap-2">
      <span className={`h-7 w-7 grid place-items-center rounded-full ${tone === "warning" ? "bg-warning-soft text-warning" : "bg-info-soft text-info"}`}>
        <Icon className="h-3.5 w-3.5" />
      </span>
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
    </div>
    <p className="font-display text-2xl font-bold text-foreground mt-2">
      {score}<span className="text-sm text-muted-foreground font-medium">/10</span>
    </p>
  </div>
);

export default Portfolio;
