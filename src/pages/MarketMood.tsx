import { AppShell } from "@/components/AppShell";
import { Header } from "@/components/Header";
import { MarketMoodCard } from "@/components/MarketMoodCard";
import { usePortfolioStore } from "@/store/usePortfolioStore";

const MarketMood = () => {
  const { marketMoods } = usePortfolioStore();
  return (
    <AppShell>
      <Header title="Market Mood" subtitle="What's moving today" />
      <div className="px-5 space-y-4 pb-4">
        {marketMoods.map((m, i) => (
          <MarketMoodCard key={m.symbol} mood={m} expanded={i === 0 || i === 2} />
        ))}
      </div>
    </AppShell>
  );
};

export default MarketMood;
