import { AppShell } from "@/components/AppShell";
import { Header } from "@/components/Header";
import { useUserStore } from "@/store/useUserStore";
import type { RiskLevel } from "@/lib/types";
import { formatINR } from "@/lib/format";
import { ShieldCheck, Bell, Sparkles, Activity, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const Settings = () => {
  const { user, risk, updateRisk } = useUserStore();

  return (
    <AppShell>
      <Header title="Profile" subtitle="Settings & preferences" />

      <section className="mx-5 rounded-2xl bg-card border border-border p-5 shadow-card flex items-center gap-4">
        <div className="h-14 w-14 rounded-full grid place-items-center gradient-hero text-primary-foreground font-display text-lg font-bold">
          {user.name[0]}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-display text-lg font-semibold text-foreground truncate">{user.name}</p>
          <p className="text-xs text-muted-foreground truncate">{user.email}</p>
        </div>
      </section>

      <section className="mx-5 mt-5">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Risk profile</h3>
        <div className="rounded-2xl bg-card border border-border p-2 grid grid-cols-3 gap-1">
          {(["Conservative", "Moderate", "Aggressive"] as RiskLevel[]).map((lvl) => (
            <button
              key={lvl}
              onClick={() => updateRisk({ riskLevel: lvl })}
              className={`py-2.5 rounded-xl text-xs font-semibold transition-smooth ${
                risk.riskLevel === lvl ? "bg-primary text-primary-foreground shadow-card" : "text-foreground hover:bg-secondary"
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-5 mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-card border border-border p-4">
          <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Monthly surplus</p>
          <p className="font-display text-lg font-semibold text-foreground mt-1">{formatINR(user.monthlySurplus)}</p>
        </div>
        <div className="rounded-2xl bg-card border border-border p-4">
          <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Goals</p>
          <p className="font-display text-lg font-semibold text-foreground mt-1">{user.goals.length}</p>
        </div>
      </section>

      <section className="mx-5 mt-5 rounded-2xl bg-card border border-border p-5 shadow-card">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Target allocation</h3>
        <div className="space-y-2 text-sm">
          {Object.entries(risk.targetAllocation).map(([k, v]) => (
            <div key={k} className="flex justify-between">
              <span className="text-foreground/85 capitalize">{k.replace(/([A-Z])/g, " $1")}</span>
              <span className="font-semibold text-foreground">{v}%</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-5 mt-5 rounded-2xl bg-card border border-border divide-y divide-border overflow-hidden">
        <Toggle icon={Sparkles} label="AI proactive alerts" value={risk.proactiveAlerts} onChange={(v) => updateRisk({ proactiveAlerts: v })} />
        <Toggle icon={Activity} label="Rebalance reminders" value={risk.rebalanceReminders} onChange={(v) => updateRisk({ rebalanceReminders: v })} />
        <Toggle icon={ShieldCheck} label="Guardrail mode" value={risk.guardrailEnabled} onChange={(v) => updateRisk({ guardrailEnabled: v })} />
        <Toggle icon={Bell} label="Market summary notifications" value={risk.marketSummaryNotifications} onChange={(v) => updateRisk({ marketSummaryNotifications: v })} />
      </section>

      <Link to="/guardrail" className="mx-5 mt-5 mb-4 flex items-center justify-between p-4 rounded-2xl bg-card border border-border hover:bg-secondary transition-smooth">
        <span className="text-sm font-semibold text-foreground">View safety center</span>
        <ChevronRight className="h-4 w-4 text-muted-foreground" />
      </Link>
    </AppShell>
  );
};

const Toggle = ({ icon: Icon, label, value, onChange }: { icon: React.ElementType; label: string; value: boolean; onChange: (v: boolean) => void }) => (
  <button onClick={() => onChange(!value)} className="w-full flex items-center gap-3 p-4 hover:bg-secondary/50 transition-smooth">
    <span className="h-9 w-9 grid place-items-center rounded-xl bg-primary-soft text-primary">
      <Icon className="h-4 w-4" />
    </span>
    <span className="flex-1 text-left text-sm font-medium text-foreground">{label}</span>
    <span className={`relative h-6 w-10 rounded-full transition-smooth ${value ? "bg-primary" : "bg-muted"}`}>
      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-card transition-smooth ${value ? "left-[18px]" : "left-0.5"}`} />
    </span>
  </button>
);

export default Settings;
