/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from 'recharts';
import { ChartColumn, Landmark, Leaf, HeartPulse, Recycle, Scale } from 'lucide-react';

export default function SaaSAnalytics() {
  // Mock analytics dataset representing successful platform adoption
  const monthlySavings = [
    { month: 'Jan', meals: 1200, weight: 600, carbonOffset: 1500 },
    { month: 'Feb', meals: 1800, weight: 890, carbonOffset: 2205 },
    { month: 'Mar', meals: 2400, weight: 1200, carbonOffset: 3000 },
    { month: 'Apr', meals: 3100, weight: 1550, carbonOffset: 3875 },
    { month: 'May', meals: 4500, weight: 2250, carbonOffset: 5625 }
  ];

  const categoryBreakdown = [
    { name: 'Prepared Cooked Food', value: 45, color: '#06b6d4' },
    { name: 'Raw / Veggie Pantry', value: 25, color: '#10b981' },
    { name: 'Baked Sourdough / Pastry', value: 20, color: '#f97316' },
    { name: 'Packaged Ration Boxes', value: 10, color: '#a855f7' }
  ];

  const efficiencyFactor = [
    { day: 'Mon', dijkstraMin: 12, manualMin: 22, loadDensity: 75 },
    { day: 'Tue', dijkstraMin: 14, manualMin: 26, loadDensity: 82 },
    { day: 'Wed', dijkstraMin: 9, manualMin: 18, loadDensity: 69 },
    { day: 'Thu', dijkstraMin: 15, manualMin: 32, loadDensity: 90 },
    { day: 'Fri', dijkstraMin: 11, manualMin: 21, loadDensity: 88 }
  ];

  return (
    <div id="analytics-master-container" className="w-full max-w-6xl mx-auto py-8 px-4 text-left relative z-10">
      
      {/* Page Title Header */}
      <div className="mb-8" id="analytics-header">
        <div className="flex items-center gap-1.5 mb-1.5 text-cyan-400 text-xs font-mono uppercase tracking-wider">
          <ChartColumn className="w-4 h-4 animate-pulse" />
          <span>Executive Metrics Deck</span>
        </div>
        <h2 className="text-3xl font-extrabold text-white tracking-tight leading-none">
          Platform Impact Analytics
        </h2>
        <p className="text-slate-400 text-xs md:text-sm mt-1 max-w-xl">
          Evaluate carbon emission mitigations, route optimization time savings, and food recovery density levels saved from landfills.
        </p>
      </div>

      {/* Row 1: Top stats indicators widgets */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6" id="saas-analytics-badges">
        <div className="p-4 bg-slate-950 border border-white/5 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">Total Recovered Stock</span>
            <span className="text-xl font-extrabold font-mono text-white block mt-1">13,000 portions</span>
          </div>
          <div className="p-2.5 bg-cyan-500/10 text-cyan-400 rounded-xl">
            <Recycle className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 bg-slate-950 border border-white/5 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">Carbon Emissions Prevented</span>
            <span className="text-xl font-extrabold font-mono text-emerald-400 block mt-1">6,500 kg CO₂</span>
          </div>
          <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-xl">
            <Leaf className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 bg-slate-950 border border-white/5 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">Regional Delivery Efficiency</span>
            <span className="text-xl font-extrabold font-mono text-orange-400 block mt-1">+43.2% Speedup</span>
          </div>
          <div className="p-2.5 bg-orange-500/10 text-orange-400 rounded-xl">
            <Scale className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 bg-slate-950 border border-white/5 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">Active ResQ Response Time</span>
            <span className="text-xl font-extrabold font-mono text-purple-400 block mt-1">14 Mins Avg</span>
          </div>
          <div className="p-2.5 bg-purple-500/10 text-purple-400 rounded-xl">
            <HeartPulse className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Row 2: Charts details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="saas-charts-grid">
        
        {/* Monthly saving volume chart (7 cols) */}
        <div className="col-span-12 lg:col-span-7 glass-panel p-5 rounded-3xl border-white/5">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200 mb-4">Cumulative Food Surplus Recovery Trends (2026)</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlySavings}>
                <XAxis dataKey="month" stroke="#475569" fontSize={10} />
                <YAxis stroke="#475569" fontSize={10} />
                <Tooltip contentStyle={{ background: '#0b0f19', border: '1px solid rgba(255,255,255,0.1)' }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 10 }} />
                <Bar dataKey="meals" fill="#06b6d4" radius={[4, 4, 0, 0]} name="Recovered Portions (qty)" />
                <Bar dataKey="weight" fill="#10b981" radius={[4, 4, 0, 0]} name="Recovered Weight (kg)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Categories Pie breakdown (5 cols) */}
        <div className="col-span-12 lg:col-span-5 glass-panel p-5 rounded-3xl border-white/5">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200 mb-3">Recovered Food Stock Composition</h3>
          
          <div className="h-56 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}%`} />
              </PieChart>
            </ResponsiveContainer>
            
            {/* Pie donut absolute core details */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-xs text-slate-500 uppercase tracking-widest font-semibold leading-none">Yield Class</span>
              <span className="text-xl font-bold font-mono text-cyan-400 mt-1">Surplus</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[10px] mt-2 font-mono">
            {categoryBreakdown.map((item, idx) => (
              <div key={idx} className="flex items-center gap-1.5 text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span>{item.name}: <strong>{item.value}%</strong></span>
              </div>
            ))}
          </div>
        </div>

        {/* Route time savings - Line Chart (12 cols) */}
        <div className="col-span-12 glass-panel p-5 rounded-3xl border-white/5">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200 mb-4">Dijkstra Shortest Path Optimization Score Card (Delivery duration vs Traditional)</h3>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={efficiencyFactor}>
                <XAxis dataKey="day" stroke="#475569" fontSize={10} />
                <YAxis stroke="#475569" fontSize={10} />
                <Tooltip contentStyle={{ background: '#0b0f19', border: '1px solid rgba(255,255,255,0.1)' }} />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Line type="monotone" dataKey="dijkstraMin" stroke="#10b981" strokeWidth={2.5} name="ResQMeal Dijkstra Route Planner (mins duration)" />
                <Line type="monotone" dataKey="manualMin" stroke="#f43f5e" strokeWidth={2.5} name="Manual dispatch routing (mins duration)" strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}
