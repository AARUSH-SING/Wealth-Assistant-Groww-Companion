export type RiskLevel = "Conservative" | "Moderate" | "Aggressive";
export type AssetType = "Stock" | "ETF" | "Mutual Fund" | "Gold" | "Debt" | "Cash";
export type Sentiment = "Bullish" | "Neutral" | "Cautious";
export type RiskBadge = "Low" | "Moderate" | "High";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  monthlySurplus: number;
  goals: string[];
}

export interface UserRiskProfile {
  riskLevel: RiskLevel;
  targetAllocation: AssetAllocation;
  guardrailEnabled: boolean;
  proactiveAlerts: boolean;
  rebalanceReminders: boolean;
  marketSummaryNotifications: boolean;
}

export interface AssetAllocation {
  largeCap: number;
  smallMidCap: number;
  gold: number;
  debt: number;
  cash: number;
}

export interface Holding {
  id: string;
  symbol: string;
  name: string;
  assetType: AssetType;
  sector: string;
  quantity: number;
  averagePrice: number;
  currentPrice: number;
  marketValue: number;
  weightPct: number;
  dayChangePct: number;
}

export interface Portfolio {
  totalValue: number;
  invested: number;
  returns: number;
  returnsPct: number;
  dayPnl: number;
  dayPnlPct: number;
  cashAvailable: number;
  holdings: Holding[];
  allocation: AssetAllocation;
  lastUpdated: string;
}

export interface WatchlistStock {
  symbol: string;
  name: string;
  price: number;
  changePct: number;
}

export interface AgentInsight {
  id: string;
  title: string;
  summary: string;
  cta?: string;
  severity: "info" | "warning" | "success";
}

export interface RebalanceAction {
  bucket: string;
  action: "Buy" | "Sell";
  amount: number;
  reason: string;
}

export interface RebalanceSuggestion {
  current: AssetAllocation;
  target: AssetAllocation;
  actions: RebalanceAction[];
  estimatedImpact: string;
}

export interface TechnicalIndicators {
  rsi: number;
  macd: "Bullish" | "Bearish" | "Neutral";
  trend: "Uptrend" | "Downtrend" | "Sideways";
}

export interface MarketMoodSummary {
  symbol: string;
  name: string;
  sentiment: Sentiment;
  summary: string;
  indicators: TechnicalIndicators;
  news: string[];
}

export interface GuardrailEvent {
  id: string;
  type: "concentration" | "overtrading" | "derivatives" | "loss-chasing";
  severity: RiskBadge;
  title: string;
  message: string;
  educationLinks: string[];
}

export interface ChatUiCard {
  type: "portfolio_insight" | "rebalance_plan" | "market_mood" | "risk_alert" | "investment_suggestion";
  title: string;
  summary: string;
  rationale?: string;
  riskNote?: string;
  cta?: { label: string; route?: string };
  data?: Record<string, unknown>;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  card?: ChatUiCard;
  createdAt: number;
}
