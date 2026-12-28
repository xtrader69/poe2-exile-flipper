
"use client";

import { useMemo, useState } from "react";
import {
  Flame, RefreshCw, Coins, TrendingUp, Search,
  Zap, ArrowUpRight, CircleDollarSign, ShieldCheck
} from "lucide-react";

const sampleTrades = [
  { name: "Divine Orb", buy: 100, sell: 118, gold: 2400, volume: 920 },
  { name: "Exalted Orb", buy: 1.2, sell: 1.5, gold: 120, volume: 740 },
  { name: "Chaos Orb", buy: 1, sell: 1.12, gold: 90, volume: 1800 },
  { name: "Regal Orb", buy: 4.2, sell: 4.8, gold: 180, volume: 550 },
  { name: "Vaal Orb", buy: 2.5, sell: 2.9, gold: 140, volume: 420 },
];

export default function Home() {
  const [gold, setGold] = useState("25000");
  const [search, setSearch] = useState("");
  const [minimum, setMinimum] = useState("0");
  const [refresh, setRefresh] = useState(false);

  const trades = useMemo(() => {
    return sampleTrades
      .filter((trade) =>
        trade.name.toLowerCase().includes(search.toLowerCase())
      )
      .map((trade) => ({
        ...trade,
        profit: trade.sell - trade.buy,
        margin: ((trade.sell - trade.buy) / trade.buy) * 100,
        efficiency:
          ((trade.sell - trade.buy) / trade.gold) * 1000,
      }))
      .filter((trade) => trade.efficiency >= Number(minimum))
      .sort((a, b) => b.efficiency - a.efficiency);
  }, [search, minimum]);

  const best = trades[0];
  const availableGold = Number(gold) || 0;

  return (
    <main className="min-h-screen bg-[#090b10] text-white">
      <header className="border-b border-white/10 bg-[#10131b]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <Flame className="text-orange-500" size={32} />
            <div>
              <h1 className="text-xl font-black tracking-widest">
                EXILE FLIPPER
              </h1>
              <p className="text-xs text-gray-500">
                PATH OF EXILE 2 MARKET INTELLIGENCE
              </p>
            </div>
          </div>
          <span className="rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs text-green-400">
            DEMO MODE
          </span>
        </div>
      </header>

      <div className="mx-auto max-w-7xl space-y-8 px-6 py-10">
        <section>
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-orange-400">
            Currency exchange intelligence
          </p>
          <h2 className="text-4xl font-black md:text-5xl">
            Find your next <span className="text-orange-500">flip.</span>
          </h2>
          <p className="mt-3 text-gray-400">
            Find profitable trades and make every piece of gold count.
          </p>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <Stat
            icon={<Coins />}
            label="Available Gold"
            value={availableGold.toLocaleString()}
          />
          <Stat
            icon={<TrendingUp />}
            label="Best Gold Efficiency"
            value={best ? best.efficiency.toFixed(2) : "—"}
            suffix="profit / 1k gold"
          />
          <Stat
            icon={<Zap />}
            label="Opportunities"
            value={trades.length.toString()}
          />
        </section>

        <section className="rounded-2xl border border-orange-500/20 bg-gradient-to-br from-[#24180f] to-[#11141b] p-6">
          <div className="flex items-center gap-3">
            <Flame className="text-orange-400" size={28} />
            <div>
              <h3 className="text-xl font-bold">Gold Efficiency Advisor</h3>
              <p className="text-sm text-gray-400">
                Find the most efficient use of your gold.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <label className="text-sm text-gray-300">
              Your available gold
              <input
                type="number"
                value={gold}
                onChange={(e) => setGold(e.target.value)}
                className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 p-3 text-white outline-none focus:border-orange-500"
              />
            </label>
            <div className="rounded-xl border border-white/10 bg-black/20 p-4">
              <p className="text-sm text-gray-400">Recommended opportunity</p>
              <p className="mt-2 text-2xl font-bold text-orange-400">
                {best?.name ?? "No matching trades"}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                {best
                  ? `${best.efficiency.toFixed(2)} profit per 1,000 gold`
                  : "Adjust your filters"}
              </p>
            </div>
          </div>

          {best && (
            <p className="mt-4 text-sm text-gray-400">
              Illustrative gold allocation:{" "}
              <span className="font-bold text-white">
                {Math.min(availableGold, best.gold).toLocaleString()} gold
              </span>
              {" "}for one sample trade.
            </p>
          )}
        </section>

        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-bold">Currency Scanner</h3>
              <p className="text-sm text-gray-500">
                Ranked by sample gold efficiency.
              </p>
            </div>
            <button
              onClick={() => {
                setRefresh(true);
                setTimeout(() => setRefresh(false), 700);
              }}
              className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm hover:bg-white/5"
            >
              <RefreshCw size={16} className={refresh ? "animate-spin" : ""} />
              Refresh
            </button>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="flex flex-1 items-center gap-2 rounded-lg border border-white/10 bg-[#11141b] px-3">
              <Search size={17} className="text-gray-500" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search currency..."
                className="w-full bg-transparent py-3 text-sm outline-none"
              />
            </div>
            <label className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#11141b] px-3 text-sm text-gray-400">
              Minimum profit / 1k gold
              <input
                type="number"
                value={minimum}
                onChange={(e) => setMinimum(e.target.value)}
                className="w-20 bg-transparent py-3 text-white outline-none"
              />
            </label>
          </div>

          <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#11141b]">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="border-b border-white/10 text-xs uppercase text-gray-500">
                <tr>
                  <th className="p-4">Currency</th>
                  <th className="p-4">Buy</th>
                  <th className="p-4">Sell</th>
                  <th className="p-4">Margin</th>
                  <th className="p-4">Gold cost</th>
                  <th className="p-4">Profit / 1k gold</th>
                </tr>
              </thead>
              <tbody>
                {trades.map((trade, index) => (
                  <tr key={trade.name} className="border-b border-white/5 hover:bg-white/[0.03]">
                    <td className="p-4 font-bold">
                      <span className="mr-2 text-orange-400">
                        {index === 0 ? "★" : "◆"}
                      </span>
                      {trade.name}
                    </td>
                    <td className="p-4 text-gray-300">{trade.buy}</td>
                    <td className="p-4 text-gray-300">{trade.sell}</td>
                    <td className="p-4 text-green-400">
                      +{trade.margin.toFixed(1)}%
                    </td>
                    <td className="p-4">{trade.gold.toLocaleString()}</td>
                    <td className="p-4 font-bold text-green-400">
                      {trade.efficiency.toFixed(2)}
                    </td>
                  </tr>
                ))}
                {trades.length === 0 && (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-gray-500">
                      No matching currencies.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-yellow-500">
            Demo data only. These are not live GGG prices or verified exchange quotes.
          </p>
        </section>

        <section className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#11141b] p-4 text-sm text-gray-400">
          <ShieldCheck className="shrink-0 text-green-400" />
          GGG API integration will be connected in a later step.
        </section>

        <footer className="border-t border-white/10 pt-6 text-center text-xs text-gray-600">
          EXILE FLIPPER · COMMUNITY MARKET TOOL · NOT AFFILIATED WITH GGG
        </footer>
      </div>
    </main>
  );
}

function Stat({
  icon,
  label,
  value,
  suffix,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  suffix?: string;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#11141b] p-5">
      <div className="mb-4 flex items-center gap-2 text-orange-400">
        {icon}
        <span className="text-sm text-gray-400">{label}</span>
      </div>
      <p className="text-3xl font-black">{value}</p>
      {suffix && <p className="mt-1 text-xs text-gray-500">{suffix}</p>}
    </div>
  );
}
