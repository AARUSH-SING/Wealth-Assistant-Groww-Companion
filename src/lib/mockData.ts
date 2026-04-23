import type {
  AgentInsight, GuardrailEvent, Holding, MarketMoodSummary,
  Portfolio, RebalanceSuggestion, UserProfile, UserRiskProfile, WatchlistStock,
} from "./types";

export const mockUser: UserProfile = {
  id: "u_aarush",
  name: "Aarush",
  email: "aarush@example.com",
  monthlySurplus: 15000,
  goals: ["Retirement at 50", "House down payment", "Emergency fund"],
};

export const mockRiskProfile: UserRiskProfile = {
  riskLevel: "Moderate",
  targetAllocation: { largeCap: 40, smallMidCap: 25, gold: 10, debt: 15, cash: 10 },
  guardrailEnabled: true,
  proactiveAlerts: true,
  rebalanceReminders: true,
  marketSummaryNotifications: false,
};

const holdings: Holding[] = [
  { id: "h1", symbol: "HDFCBANK", name: "HDFC Bank", assetType: "Stock", sector: "Banking", quantity: 75, averagePrice: 1450, currentPrice: 1600, marketValue: 120000, weightPct: 24.87, dayChangePct: 0.82 },
  { id: "h2", symbol: "RELIANCE", name: "Reliance Industries", assetType: "Stock", sector: "Energy", quantity: 32, averagePrice: 2600, currentPrice: 2875, marketValue: 92000, weightPct: 19.07, dayChangePct: -0.45 },
  { id: "h3", symbol: "TCS", name: "Tata Consultancy Services", assetType: "Stock", sector: "IT", quantity: 20, averagePrice: 3500, currentPrice: 3900, marketValue: 78000, weightPct: 16.17, dayChangePct: 1.24 },
  { id: "h4", symbol: "INFY", name: "Infosys", assetType: "Stock", sector: "IT", quantity: 36, averagePrice: 1400, currentPrice: 1500, marketValue: 54000, weightPct: 11.19, dayChangePct: 0.62 },
  { id: "h5", symbol: "SBIGOLD", name: "SBI Gold ETF", assetType: "Gold", sector: "Commodity", quantity: 850, averagePrice: 52, currentPrice: 57.06, marketValue: 48500, weightPct: 10.05, dayChangePct: 0.35 },
  { id: "h6", symbol: "NIPSMC", name: "Nippon India Small Cap Fund", assetType: "Mutual Fund", sector: "Small Cap", quantity: 1200, averagePrice: 65, currentPrice: 75, marketValue: 90000, weightPct: 18.65, dayChangePct: -1.12 },
];

export const mockPortfolio: Portfolio = {
  totalValue: 482500,
  invested: 410000,
  returns: 72500,
  returnsPct: 17.68,
  dayPnl: 1850,
  dayPnlPct: 0.38,
  cashAvailable: 18000,
  holdings,
  allocation: { largeCap: 60, smallMidCap: 18.65, gold: 10.05, debt: 0, cash: 11.3 },
  lastUpdated: new Date().toISOString(),
};

export const mockWatchlist: WatchlistStock[] = [
  { symbol: "RELIANCE", name: "Reliance Industries", price: 2875, changePct: -0.45 },
  { symbol: "HDFCBANK", name: "HDFC Bank", price: 1600, changePct: 0.82 },
  { symbol: "BAJFINANCE", name: "Bajaj Finance", price: 7120, changePct: 1.6 },
];

export const mockInsights: AgentInsight[] = [
  {
    id: "i1",
    title: "Rebalance opportunity",
    summary:
      "Your portfolio is overweight in small-cap and under-allocated to debt. Consider routing your next ₹5,000 to a short-duration debt fund for better downside protection.",
    cta: "Review plan",
    severity: "warning",
  },
];

export const mockMarketMoods: MarketMoodSummary[] = [
  {
    symbol: "NIFTY",
    name: "Nifty 50",
    sentiment: "Neutral",
    summary:
      "Nifty is consolidating near all-time highs with mild profit-booking in financials offset by IT strength. Volatility remains low.",
    indicators: { rsi: 56, macd: "Neutral", trend: "Sideways" },
    news: [
      "RBI keeps repo rate unchanged at 6.5%",
      "FII flows turn marginally positive this week",
      "Q3 earnings season largely in line with estimates",
    ],
  },
  {
    symbol: "BANKNIFTY",
    name: "Bank Nifty",
    sentiment: "Cautious",
    summary:
      "Banking index is facing pressure from NIM compression worries. Private banks lagging PSU banks on margin guidance.",
    indicators: { rsi: 42, macd: "Bearish", trend: "Downtrend" },
    news: [
      "HDFC Bank Q3: deposit growth strong, NIMs flat",
      "PSU banks rally on improving asset quality",
    ],
  },
  {
    symbol: "RELIANCE",
    name: "Reliance Industries",
    sentiment: "Bullish",
    summary:
      "Reliance is showing strength on retail growth and Jio ARPU expansion. Technicals confirm an uptrend with healthy volumes.",
    indicators: { rsi: 64, macd: "Bullish", trend: "Uptrend" },
    news: [
      "Jio adds 3.2M subscribers in latest TRAI data",
      "Reliance Retail expands quick-commerce presence",
      "Analysts raise target price to ₹3,200",
    ],
  },
];

export const mockRebalance: RebalanceSuggestion = {
  current: mockPortfolio.allocation,
  target: mockRiskProfile.targetAllocation,
  actions: [
    { bucket: "Debt", action: "Buy", amount: 30000, reason: "Underweight by 15%. Add stability." },
    { bucket: "Mid / Small Cap", action: "Sell", amount: 18000, reason: "Slightly overweight; trim risk." },
    { bucket: "Cash", action: "Sell", amount: 6000, reason: "Slightly above target idle cash." },
  ],
  estimatedImpact: "Lowers portfolio volatility by ~14% with minimal returns impact.",
};

export const mockGuardrails: GuardrailEvent[] = [
  {
    id: "g1",
    type: "concentration",
    severity: "Moderate",
    title: "High concentration in Banking + IT",
    message:
      "Over 70% of your equity is concentrated in 2 sectors. A sector-specific shock could materially impact your portfolio.",
    educationLinks: ["What is concentration risk?", "How to diversify across sectors"],
  },
];
