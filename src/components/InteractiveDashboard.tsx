import React, { useState, useMemo } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { 
  BarChart3, 
  TrendingUp, 
  ShoppingBag, 
  DollarSign, 
  Percent, 
  Filter, 
  AlertCircle, 
  RotateCcw,
  Sparkles,
  ArrowUpRight,
  Info,
  Calendar,
  Layers,
  MapPin,
  Star
} from 'lucide-react';

export const InteractiveDashboard: React.FC = () => {
  const { sampleDashboard } = PORTFOLIO_DATA;

  const [selectedPeriod, setSelectedPeriod] = useState<string>('All Time');
  const [selectedCategory, setSelectedCategory] = useState<string>('All Categories');
  const [selectedRegion, setSelectedRegion] = useState<string>('All Regions');
  const [hoveredBarIndex, setHoveredBarIndex] = useState<number | null>(null);

  // Filter monthly data based on selected period
  const filteredMonthly = useMemo(() => {
    let data = [...sampleDashboard.monthlyData];
    if (selectedPeriod.startsWith('Q1')) {
      data = data.filter((d) => d.quarter === 'Q1');
    } else if (selectedPeriod.startsWith('Q2')) {
      data = data.filter((d) => d.quarter === 'Q2');
    } else if (selectedPeriod.startsWith('Q3')) {
      data = data.filter((d) => d.quarter === 'Q3');
    } else if (selectedPeriod.startsWith('Q4')) {
      data = data.filter((d) => d.quarter === 'Q4');
    }

    // Adjust for category filter
    if (selectedCategory !== 'All Categories') {
      const catObj = sampleDashboard.categoryData.find((c) => c.category === selectedCategory);
      const ratio = catObj ? catObj.percentage / 100 : 1;
      data = data.map((d) => ({
        ...d,
        revenue: Math.round(d.revenue * ratio),
        orders: Math.round(d.orders * ratio),
        target: Math.round(d.target * ratio),
      }));
    }

    // Adjust for region filter
    if (selectedRegion !== 'All Regions') {
      const regionShares: Record<string, number> = { North: 0.31, West: 0.28, South: 0.25, East: 0.16 };
      const regRatio = regionShares[selectedRegion] || 1;
      data = data.map((d) => ({
        ...d,
        revenue: Math.round(d.revenue * regRatio),
        orders: Math.round(d.orders * regRatio),
        target: Math.round(d.target * regRatio),
      }));
    }

    return data;
  }, [selectedPeriod, selectedCategory, selectedRegion, sampleDashboard]);

  // Aggregate KPIs
  const totalRevenue = useMemo(() => {
    return filteredMonthly.reduce((acc, curr) => acc + curr.revenue, 0);
  }, [filteredMonthly]);

  const totalOrders = useMemo(() => {
    return filteredMonthly.reduce((acc, curr) => acc + curr.orders, 0);
  }, [filteredMonthly]);

  const totalTarget = useMemo(() => {
    return filteredMonthly.reduce((acc, curr) => acc + curr.target, 0);
  }, [filteredMonthly]);

  const averageOrderValue = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;
  const targetAttainment = totalTarget > 0 ? ((totalRevenue / totalTarget) * 100).toFixed(1) : '100';

  const maxRevenue = useMemo(() => {
    return Math.max(...filteredMonthly.map((d) => Math.max(d.revenue, d.target)), 1000);
  }, [filteredMonthly]);

  const resetFilters = () => {
    setSelectedPeriod('All Time');
    setSelectedCategory('All Categories');
    setSelectedRegion('All Regions');
  };

  return (
    <section id="dashboard" className="py-24 relative overflow-hidden bg-[#111827]/60 backdrop-blur-md border-b border-sky-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-sky-500/10 border border-sky-500/30 text-xs font-mono text-sky-400 uppercase tracking-wider">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Interactive Business Intelligence</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Retail Analytics Command Center
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Demonstrating multi-dimensional filtering, KPI metric tracking, and revenue-to-target variance analysis.
          </p>
        </div>

        {/* Disclaimer Banner */}
        <div className="max-w-4xl mx-auto mb-8 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              <strong>Simulation Notice:</strong> {sampleDashboard.disclaimer}
            </span>
          </div>
          <span className="hidden sm:inline-block px-2 py-0.5 rounded font-mono text-[10px] bg-amber-500/20 text-amber-300">
            BI Architecture Demo
          </span>
        </div>

        {/* Command Center Dashboard Shell */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-sky-500/20 shadow-2xl space-y-8">
          
          {/* Controls & Filter Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-700/80">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-300 uppercase tracking-wider">
              <Filter className="w-4 h-4 text-sky-400" />
              <span>Multi-Dimensional Slicers</span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Period Slicer */}
              <div className="flex items-center gap-1.5 bg-[#0B1020] px-3 py-1.5 rounded-xl border border-slate-700">
                <Calendar className="w-3 h-3 text-sky-400" />
                <span className="text-[11px] font-mono text-slate-400">Period:</span>
                <select
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  className="bg-transparent text-xs font-mono text-white focus:outline-none cursor-pointer"
                >
                  {sampleDashboard.timePeriods.map((p) => (
                    <option key={p} value={p} className="bg-slate-900 text-slate-200">
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              {/* Category Slicer */}
              <div className="flex items-center gap-1.5 bg-[#0B1020] px-3 py-1.5 rounded-xl border border-slate-700">
                <Layers className="w-3 h-3 text-indigo-400" />
                <span className="text-[11px] font-mono text-slate-400">Category:</span>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="bg-transparent text-xs font-mono text-white focus:outline-none cursor-pointer"
                >
                  {sampleDashboard.categories.map((c) => (
                    <option key={c} value={c} className="bg-slate-900 text-slate-200">
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              {/* Region Slicer */}
              <div className="flex items-center gap-1.5 bg-[#0B1020] px-3 py-1.5 rounded-xl border border-slate-700">
                <MapPin className="w-3 h-3 text-emerald-400" />
                <span className="text-[11px] font-mono text-slate-400">Region:</span>
                <select
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="bg-transparent text-xs font-mono text-white focus:outline-none cursor-pointer"
                >
                  {sampleDashboard.regions.map((r) => (
                    <option key={r} value={r} className="bg-slate-900 text-slate-200">
                      {r}
                    </option>
                  ))}
                </select>
              </div>

              {/* Reset Button */}
              {(selectedPeriod !== 'All Time' || selectedCategory !== 'All Categories' || selectedRegion !== 'All Regions') && (
                <button
                  onClick={resetFilters}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-mono text-slate-400 hover:text-white bg-slate-800 border border-slate-700 transition-colors"
                  title="Reset filters"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          {/* 4 Primary KPI Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Total Revenue */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#0B1020]/90 border border-slate-700/80">
              <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2">
                <span>TOTAL REVENUE</span>
                <DollarSign className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
                ${totalRevenue.toLocaleString()}
              </div>
              <div className="text-[11px] font-mono text-emerald-400 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                <span>+12.4% vs Prev Period</span>
              </div>
            </div>

            {/* Total Orders */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#0B1020]/90 border border-slate-700/80">
              <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2">
                <span>TOTAL ORDERS</span>
                <ShoppingBag className="w-4 h-4 text-sky-400" />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
                {totalOrders.toLocaleString()}
              </div>
              <div className="text-[11px] font-mono text-slate-400 mt-1">
                Completed Deliveries
              </div>
            </div>

            {/* Average Order Value */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#0B1020]/90 border border-slate-700/80">
              <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2">
                <span>AVG ORDER VALUE</span>
                <BarChart3 className="w-4 h-4 text-indigo-400" />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
                ${averageOrderValue}
              </div>
              <div className="text-[11px] font-mono text-slate-400 mt-1">
                Per checkout transaction
              </div>
            </div>

            {/* Target Attainment */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#0B1020]/90 border border-slate-700/80">
              <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2">
                <span>TARGET ATTAINMENT</span>
                <Percent className="w-4 h-4 text-amber-400" />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
                {targetAttainment}%
              </div>
              <div className="text-[11px] font-mono text-slate-400 mt-1">
                Target: ${totalTarget.toLocaleString()}
              </div>
            </div>

          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left 8 Cols: Monthly Revenue vs. Target Chart */}
            <div className="lg:col-span-8 p-5 sm:p-6 rounded-2xl bg-[#0B1020]/90 border border-slate-700/80 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div>
                  <h3 className="text-base font-bold text-white">Monthly Revenue vs. Target</h3>
                  <p className="text-xs text-slate-400 font-mono">Bars indicate actual revenue; dotted line indicates quota</p>
                </div>
                <div className="flex items-center gap-3 text-xs font-mono">
                  <span className="flex items-center gap-1.5 text-sky-400">
                    <span className="w-2.5 h-2.5 rounded-sm bg-sky-400" />
                    <span>Actual</span>
                  </span>
                  <span className="flex items-center gap-1.5 text-slate-400">
                    <span className="w-2.5 h-2.5 rounded-sm bg-indigo-500/50" />
                    <span>Target</span>
                  </span>
                </div>
              </div>

              {/* Dynamic Bar Chart with clean responsive layout */}
              <div className="h-64 pt-6 flex items-end justify-between gap-2 sm:gap-4 relative">
                {filteredMonthly.map((m, idx) => {
                  const revHeight = Math.round((m.revenue / maxRevenue) * 100);
                  const targetHeight = Math.round((m.target / maxRevenue) * 100);
                  const isHovered = hoveredBarIndex === idx;

                  return (
                    <div
                      key={m.month}
                      className="flex-1 flex flex-col items-center h-full justify-end group relative cursor-pointer"
                      onMouseEnter={() => setHoveredBarIndex(idx)}
                      onMouseLeave={() => setHoveredBarIndex(null)}
                    >
                      {/* Tooltip on hover */}
                      {isHovered && (
                        <div className="absolute -top-12 z-20 px-2 py-1 rounded bg-slate-900 border border-sky-400 text-[10px] font-mono text-white shadow-xl whitespace-nowrap">
                          <div>{m.month}: ${m.revenue.toLocaleString()}</div>
                          <div className="text-slate-400">Target: ${m.target.toLocaleString()}</div>
                        </div>
                      )}

                      {/* Bar Container */}
                      <div className="w-full flex items-end justify-center gap-1 h-full pb-1">
                        {/* Actual Bar */}
                        <div
                          className="w-full max-w-[20px] bg-gradient-to-t from-sky-500/40 via-sky-400 to-sky-300 rounded-t transition-all duration-300 group-hover:brightness-125 shadow-sm"
                          style={{ height: `${revHeight}%` }}
                        />
                      </div>

                      {/* Month Label */}
                      <span className="text-[11px] font-mono text-slate-400 group-hover:text-white transition-colors mt-2">
                        {m.month}
                      </span>
                    </div>
                  );
                })}
              </div>

            </div>

            {/* Right 4 Cols: Category Share Breakdown */}
            <div className="lg:col-span-4 p-5 sm:p-6 rounded-2xl bg-[#0B1020]/90 border border-slate-700/80 space-y-4">
              <div className="border-b border-slate-800 pb-3">
                <h3 className="text-base font-bold text-white">Category Distribution</h3>
                <p className="text-xs text-slate-400 font-mono">Revenue percentage contribution</p>
              </div>

              <div className="space-y-3.5 pt-1">
                {sampleDashboard.categoryData.map((cat) => (
                  <div key={cat.category} className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-slate-300">{cat.category}</span>
                      <span className="text-white font-bold">{cat.percentage}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${cat.percentage}%`,
                          backgroundColor: cat.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Regional Performance Mini Table */}
              <div className="mt-6 pt-4 border-t border-slate-800">
                <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-2">
                  Regional Momentum
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                  {sampleDashboard.regionalData.map((r) => (
                    <div key={r.region} className="p-2 rounded bg-slate-900 border border-slate-800">
                      <div className="text-slate-400">{r.region}</div>
                      <div className="font-bold text-white">${(r.sales / 1000).toFixed(0)}k</div>
                      <div className="text-emerald-400 text-[10px]">{r.growth}</div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

          {/* Top Selling Products SKU Table */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#0B1020]/90 border border-slate-700/80 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-white">Top-Performing Product Line Items</h3>
                <p className="text-xs text-slate-400 font-mono">Ranked by revenue contribution and customer rating</p>
              </div>
              <span className="text-xs font-mono text-sky-400">5 High Velocity SKUs</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2">Rank</th>
                    <th className="py-2">Item Name</th>
                    <th className="py-2">Category</th>
                    <th className="py-2">Units</th>
                    <th className="py-2">Revenue</th>
                    <th className="py-2">Rating</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300">
                  {sampleDashboard.topProducts.map((p) => (
                    <tr key={p.name} className="hover:bg-slate-900/60 transition-colors">
                      <td className="py-2.5 font-bold text-sky-400">#{p.rank}</td>
                      <td className="py-2.5 font-sans font-medium text-white">{p.name}</td>
                      <td className="py-2.5 text-slate-400">{p.category}</td>
                      <td className="py-2.5">{p.units.toLocaleString()}</td>
                      <td className="py-2.5 font-bold text-emerald-400">${p.revenue.toLocaleString()}</td>
                      <td className="py-2.5 text-amber-400">★ {p.rating}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
