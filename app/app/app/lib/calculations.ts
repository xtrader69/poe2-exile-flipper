
export interface TradeOpportunity {
  name: string;
  buyPrice: number;
  sellPrice: number;
  goldCost: number;
  volume: number;
}

export interface RankedTrade extends TradeOpportunity {
  netProfit: number;
  profitMargin: number;
  goldEfficiency: number;
  affordable: boolean;
}

export function calculateTrade(
  trade: TradeOpportunity,
  availableGold: number
): RankedTrade {
  const netProfit = trade.sellPrice - trade.buyPrice;

  const profitMargin =
    trade.buyPrice > 0
      ? (netProfit / trade.buyPrice) * 100
      : 0;

  const goldEfficiency =
    trade.goldCost > 0
      ? (netProfit / trade.goldCost) * 1000
      : 0;

  return {
    ...trade,
    netProfit,
    profitMargin,
    goldEfficiency,
    affordable: availableGold >= trade.goldCost,
  };
}

export function rankTrades(
  trades: TradeOpportunity[],
  availableGold: number
): RankedTrade[] {
  return trades
    .map((trade) => calculateTrade(trade, availableGold))
    .sort((a, b) => b.goldEfficiency - a.goldEfficiency);
}

export function getBestTrade(
  trades: RankedTrade[]
): RankedTrade | null {
  return (
    trades.find(
      (trade) => trade.affordable && trade.goldEfficiency > 0
    ) ?? null
  );
}

export function getRecommendedAllocation(
  trade: RankedTrade,
  availableGold: number
): number {
  return Math.min(trade.goldCost, availableGold);
}
