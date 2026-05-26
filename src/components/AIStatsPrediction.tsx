/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, BrainCircuit, Activity, RotateCcw, AlertCircle, ShoppingBag } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface PredictionData {
  predictedWastagePercent: number;
  wastageStatus: string;
  suggestedPriorityNgo: string;
  predictedShortageZones: string[];
  copilotInsights: string;
  algorithmTip: string;
}

interface AIStatsPredictionProps {
  currentInventory: any[];
}

export default function AIStatsPrediction({ currentInventory }: AIStatsPredictionProps) {
  const [prediction, setPrediction] = useState<PredictionData | null>(null);
  const [loading, setLoading] = useState(false);
  const [isWaveActive, setIsWaveActive] = useState(true);

  // Recharts prediction chart dataset
  const chartData = [
    { hour: '08:00', wasteKg: 120, rescuedKg: 80, predictedShortageIdx: 12 },
    { hour: '11:00', wasteKg: 190, rescuedKg: 150, predictedShortageIdx: 24 },
    { hour: '14:00', wasteKg: 280, rescuedKg: 240, predictedShortageIdx: 38 },
    { hour: '17:00', wasteKg: 350, rescuedKg: 310, predictedShortageIdx: 52 },
    { hour: '20:00', wasteKg: 210, rescuedKg: 390, predictedShortageIdx: 19 },
    { hour: '23:00', wasteKg: 95, rescuedKg: 420, predictedShortageIdx: 5 }
  ];

  const fetchAIPrediction = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentInventory })
      });
      const data = await res.json();
      setPrediction(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAIPrediction();
  }, [currentInventory]);

  return (
    <div id="ai-predictions-wrapper" className="glass-panel p-6 rounded-3xl border-cyan-500/10 text-left relative overflow-hidden">
      
      {/* Decorative backglow glows */}
      <div className="absolute right-0 top-0 w-32 h-32 bg-cyan-500/10 rounded-full filter blur-2xl pointer-events-none" />

      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-white/5 pb-5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <BrainCircuit className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest leading-none">Gemini 3.5 Copilot</span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
            </div>
            <h3 className="text-xl font-extrabold text-slate-150 tracking-tight mt-1">Smart Food Forecasting</h3>
          </div>
        </div>

        <button
          onClick={fetchAIPrediction}
          disabled={loading}
          className="flex items-center justify-center gap-2 self-start bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 font-semibold text-xs py-2 px-3.5 rounded-lg border border-cyan-500/30 transition-all cursor-pointer"
        >
          <RotateCcw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
          <span>{loading ? 'Re-analyzing...' : 'Refresh AI model'}</span>
        </button>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-16 text-slate-400 gap-4" id="ai-loading">
          <div className="flex items-center gap-1.5">
            <span className="wave-bar" style={{ animationDelay: '0.1s' }} />
            <span className="wave-bar" style={{ animationDelay: '0.2s' }} />
            <span className="wave-bar" style={{ animationDelay: '0.3s' }} />
            <span className="wave-bar" style={{ animationDelay: '0.4s' }} />
            <span className="wave-bar" style={{ animationDelay: '0.5s' }} />
          </div>
          <p className="text-xs font-mono text-cyan-400 uppercase tracking-widest animate-pulse">Running advanced machine learning matrix predictions...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="ai-prediction-layout">
          {/* Main indicators - 5 cols */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            
            {/* Stat Box 1: Percentage of Waste */}
            <div className="p-4 bg-slate-950 border border-white/5 rounded-2xl flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Predicted Wastage Threat</span>
                <p id="pred-pct-status" className="text-xs text-slate-300 font-light mt-0.5">{prediction?.wastageStatus || 'Optimized routing active'}</p>
              </div>
              <div className="text-right">
                <span id="pred-waste-pct" className="text-3xl font-extrabold font-mono text-orange-400 drop-shadow-[0_0_8px_rgba(249,115,22,0.3)]">
                  {prediction?.predictedWastagePercent || 15.6}%
                </span>
              </div>
            </div>

            {/* Stat Box 2: Suggested Priority Target */}
            <div className="p-4 bg-slate-950 border border-white/5 rounded-2xl flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Suggested Priority Shelter</span>
                <p id="pred-priority-target" className="text-xs font-bold text-cyan-300 mt-1">{prediction?.suggestedPriorityNgo || 'Hope Rescue Shelter'}</p>
              </div>
              <div className="p-2 bg-cyan-500/15 rounded-xl border border-cyan-500/20 text-cyan-400">
                <ShoppingBag className="w-5 h-5" />
              </div>
            </div>

            {/* Simulated Live Audio or Neural Waveform */}
            <div className="p-4 bg-slate-950 border border-white/5 rounded-2xl flex flex-col gap-2 relative">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Heuristic Optimizer Waveform</span>
                <span className="text-[8px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">STREAMING</span>
              </div>
              
              <div className="h-10 flex items-center justify-center gap-1 bg-slate-900 rounded-lg overflow-hidden border border-white/5">
                {[...Array(14)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-[3px] bg-cyan-400/70 rounded"
                    animate={{
                      height: isWaveActive ? [8, 28, 4, 18, 8][i % 5] : 6,
                    }}
                    transition={{
                      duration: 0.8 + (i * 0.1),
                      repeat: Infinity,
                      repeatType: "reverse",
                      ease: "easeInOut"
                    }}
                  />
                ))}
              </div>
            </div>

          </div>

          {/* AI text insights - 7 cols */}
          <div className="lg:col-span-7 flex flex-col justify-between glass-panel p-5 rounded-2xl border-white/5 relative">
            <div className="flex-1">
              <div className="flex items-center gap-1.5 text-slate-300 font-semibold text-xs mb-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Forecasting Copilot Recommendations</span>
              </div>
              
              {/* Graphical Dispatch Blueprint */}
              <div className="mb-5 bg-slate-950/50 rounded-xl border border-cyan-500/10 p-4">
                <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest block mb-3">Generated Dispatch Blueprint</span>
                <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 w-full">
                  
                  {/* Origin */}
                  <div className="flex-1 bg-slate-900 border border-white/5 rounded-lg p-3 text-center w-full">
                    <span className="text-2xl block mb-1">📡</span>
                    <span className="text-[9px] text-slate-500 uppercase tracking-widest block font-bold">Detected Deficits</span>
                    <div className="mt-1 flex flex-col gap-1">
                      {prediction?.predictedShortageZones?.slice(0,2).map((zone, idx) => (
                        <span key={idx} className="text-[10px] text-slate-300 truncate">{zone}</span>
                      )) || <span className="text-[10px] text-slate-300">Scanning regions...</span>}
                    </div>
                  </div>

                  {/* Arrow */}
                  <div className="hidden sm:flex text-cyan-500/50 font-bold text-xl">➔</div>
                  <div className="sm:hidden text-cyan-500/50 font-bold text-xl rotate-90">➔</div>

                  {/* Target */}
                  <div className="flex-1 bg-cyan-500/5 border border-cyan-500/20 rounded-lg p-3 text-center w-full shadow-[0_0_15px_rgba(6,182,212,0.1)]">
                    <span className="text-2xl block mb-1">🎯</span>
                    <span className="text-[9px] text-cyan-400 uppercase tracking-widest block font-bold">Recommended Target</span>
                    <span className="text-[11px] font-bold text-white mt-1 block truncate">
                      {prediction?.suggestedPriorityNgo || 'Awaiting Analysis'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Actual server response details */}
              <div className="relative pl-4 border-l-2 border-cyan-500/30">
                <p id="copilot-text-box" className="text-xs text-slate-400 leading-relaxed font-light mb-4 italic">
                  "{prediction?.copilotInsights || 'Select active food items under the catalog screen to construct neural predictive trend tables.'}"
                </p>
              </div>
            </div>

            {/* Algorithm Copilot Tip */}
            {prediction?.algorithmTip && (
              <div className="mt-4 pt-4 border-t border-white/5 flex items-start gap-2 text-[11px] text-slate-400 font-mono">
                <AlertCircle className="w-3.5 h-3.5 text-lime-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Tip:</strong> {prediction.algorithmTip}
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Predictive Recharts graph */}
      <div id="ai-recharts-box" className="mt-6 p-4 bg-slate-950 border border-white/5 rounded-2xl">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">ResQMeal Daily Rescue vs Wastage Wave Dynamics (Prediction matrix)</h4>
        <div className="h-44 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <XAxis dataKey="hour" stroke="#475569" fontSize={10} />
              <YAxis stroke="#475569" fontSize={10} />
              <Tooltip contentStyle={{ background: '#0b0f19', border: '1px solid rgba(255,255,255,0.1)' }} />
              <Area type="monotone" dataKey="rescuedKg" stroke="#10b981" fillOpacity={0.1} fill="rgba(16, 185, 129, 0.2)" name="Rescued Surplus (kg)" />
              <Area type="monotone" dataKey="wasteKg" stroke="#ef4444" fillOpacity={0.05} fill="rgba(239, 68, 68, 0.1)" name="Wasted Food (kg)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}
