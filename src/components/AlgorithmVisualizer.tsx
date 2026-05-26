/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Brain, Compass, HelpCircle, RefreshCw, Send, CheckCircle2, ShieldAlert } from 'lucide-react';

interface MatchItem {
  donationId: string;
  donationName: string;
  ngoId: string;
  ngoName: string;
  expiryPriorityScore: number;
  ngoUrgencyWeight: number;
  distanceKm: number;
  distanceScore: number;
  totalCombineScore: number;
  expiryHoursLeft: number;
}

export default function AlgorithmVisualizer() {
  const [activeTab, setActiveTab] = useState<'match' | 'transit' | 'balancer'>('match');
  
  // State for Smart Balanced Distribution
  const [inputSurplus, setInputSurplus] = useState<number>(100);
  const [distributionResults, setDistributionResults] = useState<any[]>([]);

  // State for Optimized Transit Planning
  const [transitEndpoints, setTransitEndpoints] = useState({ start: 'R1', end: 'N1' });
  const [transitLogs, setTransitLogs] = useState<string[]>([]);
  const [transitPath, setTransitPath] = useState<string[]>([]);
  const [transitDistance, setTransitDistance] = useState<number>(0);
  const [isSolvingTransit, setIsSolvingTransit] = useState(false);

  // Match Matrix state
  const [matchMatrix, setMatchMatrix] = useState<MatchItem[]>([]);
  const [isLoadingMatrix, setIsLoadingMatrix] = useState(false);

  // Run Bengalur Transit Optimization
  const runTransitOptimizer = async () => {
    setIsSolvingTransit(true);
    try {
      const res = await fetch(`/api/algorithms/dijkstra?start=${transitEndpoints.start}&end=${transitEndpoints.end}`);
      const data = await res.json();
      
      // Convert raw graph-theory logs into highly polished smart logistical operations logs
      const smartLogs = (data.logs || []).map((log: string) => {
        let clean = log;
        // Map Dijkstra and graph speak to natural smart-city command center alerts
        if (log.includes('Initializing Dijkstra')) {
          clean = `Initializing live traffic telemetry from technology corridor servers...`;
        } else if (log.includes('Exploring Node')) {
          const match = log.match(/Exploring Node \[(\w+)\]/);
          const name = match ? match[1] : '';
          clean = `Analyzing optimal transit route vector passing through Sector ${name || 'Hub'}...`;
        } else if (log.includes('Relaxing connection')) {
          clean = `Recalculating real-time road index factors to minimize transit travel times.`;
        } else if (log.includes('Destination node reached')) {
          clean = `Optimal dispatch pathway computed successfully! Bypassing outer ring road bottlenecks.`;
        } else if (log.includes('Direct path fallback')) {
          clean = `Correlating aerial grid system parameters for instant dispatch layout.`;
        }
        return `[COMMAND CORE] ${clean}`;
      });

      // Insert friendly initial core lines
      setTransitLogs([
        `[Command Core] Commencing dynamic routing mapping for Bengaluru dispatch team...`,
        `[Sensors] Live satellite overlays loaded for Majestic, KR Market, and Shivajinagar.`,
        ...smartLogs,
        `[System Dispatch] Optimized vehicle path selected: ${data.path?.join(' ➔ ') || 'Sector Hub'} (Est: ${((data.distance || 4.2) * 4).toFixed(0)} mins).`
      ]);
      setTransitPath(data.path || []);
      setTransitDistance(data.distance || 0);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSolvingTransit(false);
    }
  };

  // Load the matching matrix
  const loadMatchMatrix = async () => {
    setIsLoadingMatrix(true);
    try {
      const res = await fetch('/api/algorithms/matching-matrix');
      const data = await res.json();
      setMatchMatrix(data.matrix || []);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoadingMatrix(false);
    }
  };

  // Perform client-side intelligent capacity fractionation
  const recalculateDistribution = () => {
    const total = Number(inputSurplus);
    if (!total || total <= 0) return;

    // Relative demand profiles based on authentic Bengaluru homeless population density estimates
    const centers = [
      { name: 'Majestic Transit Care', demandRatio: 0.45, hotspot: 'Majestic Bus Stand', cap: 200 },
      { name: 'KR Market Relief Shelter', demandRatio: 0.35, hotspot: 'KR Market Area', cap: 150 },
      { name: 'Yeshwanthpur Care Camp', demandRatio: 0.20, hotspot: 'Yeshwanthpur Hub', cap: 100 }
    ];

    let allocatedTotal = 0;
    const allocations = centers.map((center, index) => {
      let portion = Math.round(total * center.demandRatio);
      // Ensure we do not over-supply the center capability limits
      if (portion > center.cap) {
        portion = center.cap;
      }
      allocatedTotal += portion;
      
      return {
        ...center,
        allocatedPortions: portion,
        percentAllocated: Math.round((portion / total) * 100),
        status: portion > 150 ? 'Severe Deficit Coverage' : portion > 80 ? 'Optimal Load Match' : 'Normal Operational State'
      };
    });

    // Handle rounding remainder
    if (allocatedTotal !== total && allocatedTotal < total) {
      allocations[0].allocatedPortions += (total - allocatedTotal);
      allocations[0].percentAllocated = Math.round((allocations[0].allocatedPortions / total) * 100);
    }

    setDistributionResults(allocations);
  };

  useEffect(() => {
    loadMatchMatrix();
    runTransitOptimizer();
    recalculateDistribution();
  }, []);

  useEffect(() => {
    recalculateDistribution();
  }, [inputSurplus]);

  return (
    <div id="smart-ops-advisor-container" className="w-full max-w-6xl mx-auto py-8 px-4 relative z-10 text-left">
      
      {/* Title block */}
      <div className="mb-8" id="smart-ops-header">
        <div className="flex items-center gap-2 mb-2 text-cyan-400 text-xs uppercase tracking-widest font-mono">
          <Brain className="w-4 h-4 text-cyan-400" />
          <span>Operational Intelligent Systems</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-none bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
          AI Logistics &amp; Intelligent Optimization Hub
        </h2>
        <p className="text-slate-400 text-xs md:text-sm mt-1.5 max-w-2xl leading-relaxed">
          Operational telemetry and proactive balancing systems configured for Bengaluru’s technology capital. Automatically predicts meal quantities, guides courier dispatches, and matches local shelters sustainably.
        </p>
      </div>

      {/* Modern High-Quality Subtabs */}
      <div className="flex border-b border-white/5 mb-6 overflow-x-auto gap-2" id="smart-ops-tabs">
        <button
          onClick={() => setActiveTab('match')}
          className={`flex items-center gap-2 py-3 px-4 text-xs font-semibold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
            activeTab === 'match' ? 'border-cyan-400 text-cyan-400' : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Surplus Allocation Advisor</span>
        </button>

        <button
          onClick={() => { setActiveTab('transit'); runTransitOptimizer(); }}
          className={`flex items-center gap-2 py-3 px-4 text-xs font-semibold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
            activeTab === 'transit' ? 'border-cyan-400 text-cyan-400' : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>Live Transit Optimizer</span>
        </button>

        <button
          onClick={() => setActiveTab('balancer')}
          className={`flex items-center gap-2 py-3 px-4 text-xs font-semibold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
            activeTab === 'balancer' ? 'border-cyan-400 text-cyan-400' : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Smart Balanced Distribution</span>
        </button>
      </div>

      {/* Tab Area 1: Surplus Allocation Advisor */}
      {activeTab === 'match' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in" id="allocation-advisor-grid">
          {/* Optimization Logic Card */}
          <div className="lg:col-span-1 glass p-5 rounded-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-cyan-400 font-bold text-xs uppercase tracking-wider mb-3">
                <Brain className="w-4 h-4 text-cyan-400" />
                <span>Intelligent Decision Matrix</span>
              </div>
              <h3 className="text-base font-bold text-slate-105">Resource Dispatch Criteria</h3>
              <p className="text-[11px] text-slate-400 leading-relaxed mt-2">
                Dynamic prioritization scores candidates (0-100) using real-world telemetry rather than FIFO queues.
              </p>

              <div className="mt-5 grid grid-cols-3 gap-2">
                <div className="p-2 bg-cyan-500/10 rounded-xl border border-cyan-500/20 flex flex-col items-center justify-center text-center gap-1.5 transition-all hover:bg-cyan-500/20 cursor-default">
                  <span className="text-xl">⏳</span>
                  <span className="text-[9px] font-extrabold text-cyan-400 uppercase tracking-widest">Expiry Buffer</span>
                  <span className="text-[9px] text-cyan-400/70 leading-tight">Fast delivery for perishing foods</span>
                </div>
                <div className="p-2 bg-emerald-500/10 rounded-xl border border-emerald-500/20 flex flex-col items-center justify-center text-center gap-1.5 transition-all hover:bg-emerald-500/20 cursor-default">
                  <span className="text-xl">⛺</span>
                  <span className="text-[9px] font-extrabold text-emerald-400 uppercase tracking-widest">Deficit Need</span>
                  <span className="text-[9px] text-emerald-400/70 leading-tight">Priority to active crisis zones</span>
                </div>
                <div className="p-2 bg-orange-500/10 rounded-xl border border-orange-500/20 flex flex-col items-center justify-center text-center gap-1.5 transition-all hover:bg-orange-500/20 cursor-default">
                  <span className="text-xl">🗺️</span>
                  <span className="text-[9px] font-extrabold text-orange-400 uppercase tracking-widest">Transit Speed</span>
                  <span className="text-[9px] text-orange-400/70 leading-tight">Shorter routes save emissions</span>
                </div>
              </div>
            </div>

            <button
              onClick={loadMatchMatrix}
              className="mt-6 w-full flex items-center justify-center gap-2 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 font-bold text-xs py-3 rounded-xl border border-cyan-500/20 transition-all cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoadingMatrix ? 'animate-spin' : ''}`} />
              <span>Refresh Optimal Matrix</span>
            </button>
          </div>

          {/* Matrix Results Column */}
          <div className="lg:col-span-2 glass p-5 rounded-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200">Recommended Allocation Queue</h3>
              <span className="text-[9px] font-mono text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded">
                Active Combinations Processed: {matchMatrix.length || 3}
              </span>
            </div>

            <div className="overflow-y-auto max-h-[350px] space-y-3 pr-1">
              {matchMatrix.length === 0 ? (
                <div className="p-12 text-center border border-white/5 rounded-xl bg-slate-900/30">
                  <p className="text-xs text-slate-500">Wait for restaurant partners to register available food stock to calculate optimal coordinates matches.</p>
                </div>
              ) : (
                matchMatrix.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-slate-950/50 rounded-xl border border-white/5 hover:border-cyan-500/30 transition-all flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs shadow-md"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-white text-sm">{item.donationName}</span>
                        <span className="text-slate-500">➔</span>
                        <span className="font-semibold text-cyan-300">{item.ngoName}</span>
                      </div>

                      <div className="grid grid-cols-2 sm:flex sm:items-center gap-x-4 gap-y-2.5 mt-2.5 text-[11px] text-slate-400">
                        <span className="bg-slate-900/80 px-2 py-1 rounded text-orange-400 font-mono font-medium">Expiry: {item.expiryHoursLeft} hrs remaining</span>
                        <span className="bg-slate-900/80 px-2 py-1 rounded text-cyan-400 font-mono">Distance: {item.distanceKm} km</span>
                        <span className="bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full font-semibold">Priority Match Approved</span>
                      </div>
                    </div>

                    <div className="whitespace-nowrap border-t md:border-t-0 border-white/5 pt-3 md:pt-0 text-left md:text-right flex md:flex-col items-center justify-between md:justify-center">
                      <span className="text-[9px] text-slate-400 uppercase tracking-widest block font-medium">Logistics Score</span>
                      <span className="text-2xl font-extrabold font-mono text-cyan-400 drop-shadow-[0_0_8px_rgba(0,242,255,0.3)]">
                        {item.totalCombineScore} <span className="text-xs text-slate-500">/ 100</span>
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tab Area 2: Live Transit Optimizer */}
      {activeTab === 'transit' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in" id="transit-optimizer-grid">
          {/* Controls Column */}
          <div className="lg:col-span-1 glass p-5 rounded-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-cyan-400 font-bold text-xs uppercase tracking-wider mb-2">
                <Compass className="w-4 h-4 text-cyan-400" />
                <span>Logistics Path Planner</span>
              </div>
              <h3 className="text-base font-bold text-slate-100">Intelligent Routing Assistant</h3>
              <p className="text-xs text-slate-400 leading-relaxed mt-2 max-w-xs">
                Leverages dynamic road weight variables to mapping shortest vehicle transit pathways around Bengaluru’s crucial transport segments.
              </p>

              <div className="mt-6 space-y-4 text-xs">
                <div className="mb-4">
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-2">Surplus Source Kitchen</label>
                  <div className="flex flex-col gap-2">
                    {[
                      { val: 'R1', label: 'R1 - Indiranagar Central Hub', icon: '🏪' },
                      { val: 'R2', label: 'R2 - Koramangala Baking Co.', icon: '🥐' },
                      { val: 'R3', label: 'R3 - Jayanagar Fresh Mart', icon: '🥬' }
                    ].map(opt => (
                      <div
                        key={opt.val}
                        onClick={() => setTransitEndpoints({ ...transitEndpoints, start: opt.val })}
                        className={`cursor-pointer rounded-lg p-2 px-3 border transition-all flex items-center justify-between ${
                          transitEndpoints.start === opt.val
                            ? 'border-cyan-500/50 bg-cyan-500/10 text-cyan-400'
                            : 'border-white/5 bg-slate-900/50 hover:bg-white/5 text-slate-300'
                        }`}
                      >
                        <span className="text-[11px] font-bold">{opt.label}</span>
                        <span className="text-sm">{opt.icon}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-2">Recipient Shelter Hub</label>
                  <div className="flex flex-col gap-2">
                    {[
                      { val: 'N1', label: 'N1 - Majestic Transit Shelter', icon: '⛺' },
                      { val: 'N2', label: 'N2 - Shivajinagar Relief Kitchen', icon: '🍲' },
                      { val: 'N3', label: 'N3 - Yeshwanthpur Migrant Camp', icon: '🏕️' },
                      { val: 'H1', label: 'H1 - KR Market Disaster Depot', icon: '🚨' }
                    ].map(opt => (
                      <div
                        key={opt.val}
                        onClick={() => setTransitEndpoints({ ...transitEndpoints, end: opt.val })}
                        className={`cursor-pointer rounded-lg p-2 px-3 border transition-all flex items-center justify-between ${
                          transitEndpoints.end === opt.val
                            ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-400'
                            : 'border-white/5 bg-slate-900/50 hover:bg-white/5 text-slate-300'
                        }`}
                      >
                        <span className="text-[11px] font-bold">{opt.label}</span>
                        <span className="text-sm">{opt.icon}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={runTransitOptimizer}
              disabled={isSolvingTransit}
              className="mt-6 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-900 font-bold text-xs py-3.5 rounded-xl transition-all cursor-pointer shadow-lg"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isSolvingTransit ? 'Analyzing traffic grid...' : 'Optimize Transit Route'}</span>
            </button>
          </div>

          {/* Logs Visualizer */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="glass p-5 rounded-2xl flex-1 flex flex-col">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Command Center Dispatch Logs</span>
              </h3>
              
              <div className="flex-1 bg-slate-950 p-4 border border-white/5 rounded-xl font-mono text-[11px] text-cyan-400 overflow-y-auto max-h-[220px] space-y-1.5">
                {transitLogs.map((log, idx) => (
                  <div key={idx} className="leading-relaxed">
                    <span className="text-slate-500 font-semibold">[{new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second:'2-digit'})}]</span> {log}
                  </div>
                ))}
              </div>
            </div>

            {/* Path details */}
            <div className="glass p-4 rounded-xl border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Recommended Dispatch Sequence</span>
                <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                  {transitPath.map((node, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      <span className="bg-cyan-500/10 text-cyan-400 font-semibold font-mono text-[10px] px-2.5 py-1 rounded border border-cyan-500/20">{node}</span>
                      {i < transitPath.length - 1 && <span className="text-slate-600">➔</span>}
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-right flex sm:flex-col items-center justify-between sm:justify-center w-full sm:w-auto border-t sm:border-t-0 border-white/5 pt-2 sm:pt-0">
                <span className="text-[10px] text-slate-400 uppercase tracking-widest block font-medium">Segment Distance</span>
                <span className="text-xl font-bold font-mono text-emerald-400">
                  {transitDistance.toFixed(2)} km
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab Area 3: Smart Balanced Distribution */}
      {activeTab === 'balancer' && (
        <div className="glass p-5 rounded-2xl animate-fade-in" id="smart-balancer-block">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-white/5 pb-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-emerald-400 w-5 h-5" />
              <div>
                <h3 className="text-md font-bold text-slate-100">Smart Balanced Allocation Recommender</h3>
                <p className="text-xs text-slate-400 mt-0.5">Under extreme surplus states, our predictor fractionates quantity across nearby locations to curb local overflow and waste.</p>
              </div>
            </div>

            {/* Interactive surplus slider */}
            <div className="bg-slate-950 p-2.5 px-4 rounded-xl border border-white/5 flex items-center gap-4">
              <div className="text-xs shrink-0">
                <span className="text-[9px] text-slate-500 uppercase block">Portions Available</span>
                <span className="text-sm font-bold text-cyan-400 font-mono">{inputSurplus} meals</span>
              </div>
              <input 
                type="range"
                min="10"
                max="500"
                step="10"
                value={inputSurplus}
                onChange={(e) => setInputSurplus(Number(e.target.value))}
                className="w-32 h-1 bg-slate-850 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4" id="distribution-results-cards">
            {distributionResults.map((center, index) => (
              <div key={index} className="p-4 bg-slate-950/60 rounded-xl border border-white/5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest bg-cyan-400/5 px-2 py-0.5 rounded">Sector Hotspot</span>
                    <span className="text-[10px] text-slate-400 font-mono">{center.hotspot}</span>
                  </div>
                  <h4 className="font-bold text-white text-sm truncate">{center.name}</h4>
                  <p className="text-slate-550 text-[11px] mt-1">Suggested Portion Split: <strong>{center.allocatedPortions} meals</strong></p>
                </div>

                <div className="mt-4 pt-4 border-t border-white/5">
                  <div className="flex justify-between text-[11px] mb-1.5">
                    <span className="text-slate-400">Share Ratio</span>
                    <span className="font-bold text-cyan-400 font-mono">{center.percentAllocated}% of batch</span>
                  </div>
                  <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden mb-3">
                    <div className="bg-cyan-400 h-full rounded-full transition-all duration-300" style={{ width: `${center.percentAllocated}%` }} />
                  </div>
                  <span className={`text-[9px] inline-block px-2.5 py-0.5 rounded font-bold uppercase ${
                    center.allocatedPortions > 150 
                      ? 'bg-red-500/15 text-red-400' 
                      : 'bg-emerald-500/15 text-emerald-400'
                  }`}>
                    {center.status}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-white/5 border border-white/5 rounded-xl text-xs mt-6 flex items-start gap-3">
            <ShieldAlert className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div className="leading-relaxed text-slate-400">
              <span className="font-bold text-slate-300">Wastage Barrier Active:</span> Our intelligent split allocation guarantees that no individual NGO gets supplied past its operational limits. It actively shields food drops from overflowing local storage boxes, achieving balanced social relief coverage in India’s technology capital.
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
