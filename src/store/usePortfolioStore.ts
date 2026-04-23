import { create } from "zustand";
import { mockPortfolio, mockInsights, mockWatchlist, mockMarketMoods, mockRebalance, mockGuardrails } from "@/lib/mockData";
import type { Portfolio, AgentInsight, WatchlistStock, MarketMoodSummary, RebalanceSuggestion, GuardrailEvent } from "@/lib/types";

interface PortfolioState {
  portfolio: Portfolio;
  insights: AgentInsight[];
  watchlist: WatchlistStock[];
  marketMoods: MarketMoodSummary[];
  rebalance: RebalanceSuggestion;
  guardrails: GuardrailEvent[];
}

export const usePortfolioStore = create<PortfolioState>(() => ({
  portfolio: mockPortfolio,
  insights: mockInsights,
  watchlist: mockWatchlist,
  marketMoods: mockMarketMoods,
  rebalance: mockRebalance,
  guardrails: mockGuardrails,
}));
