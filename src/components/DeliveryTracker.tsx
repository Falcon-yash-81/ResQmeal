/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Route, Navigation, Compass, CheckCircle2, Phone, ShieldAlert, Award, ChartColumn, Factory, Heart, Leaf } from 'lucide-react';
import { Delivery, MapNode } from '../types';
import LiveCityMap from './LiveCityMap';

interface DeliveryTrackerProps {
  deliveries: Delivery[];
  onSimulateStep: (id: string) => void;
  nodes: MapNode[];
  emergencyActive: boolean;
}

export default function DeliveryTracker({ deliveries, onSimulateStep, nodes, emergencyActive }: DeliveryTrackerProps) {
  const [analyticsModal, setAnalyticsModal] = useState<Delivery | null>(null);

  return (
    <div id="tracker-container" className="w-full max-w-6xl mx-auto py-8 px-4 text-left relative z-10">
      
      {/* Title block */}
      <div className="mb-8" id="tracker-header">
        <div className="flex items-center gap-1.5 mb-1.5 text-cyan-400 text-xs font-mono uppercase tracking-wider">
          <Route className="w-4 h-4 animate-spin" />
          <span>Real-time Dispatch Desk</span>
        </div>
        <h2 className="text-3xl font-extrabold text-white tracking-tight leading-none">
          Delivery Routing &amp; Tracking
        </h2>
        <p className="text-slate-400 text-xs md:text-sm mt-1 max-w-xl">
          Observe live meal dispatches moving dynamically along generated shortest path networks. Play driving step movements below.
        </p>
      </div>

      {/* Live Map Integration */}
      <div className="mb-8 w-full">
        <LiveCityMap
          nodes={nodes}
          activeDeliveries={deliveries}
          emergencyActive={emergencyActive}
        />
      </div>

      {deliveries.length === 0 ? (
        <div className="glass-panel p-12 rounded-3xl border-white/5 text-center flex flex-col items-center justify-center py-24 text-slate-500">
          <Navigation className="w-12 h-12 text-slate-650 animate-bounce mb-3" />
          <p className="text-sm">No active dispatch runs mapped in Bengaluru.</p>
          <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">Register new food portions on the restaurant page, claim them on the NGO screen, to kickstart Dijkstra path dispatches.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="tracker-layout-grid">
          
          {/* Loop over deliveries */}
          {deliveries.map((del) => {
            const isFinished = del.status === 'delivered';

            return (
              <div
                key={del.id}
                className="col-span-12 lg:col-span-6 glass-panel p-5 rounded-3xl border-white/5 flex flex-col justify-between hover:border-cyan-500/20 transition-all text-xs"
                id={`delivery-panel-${del.id}`}
              >
                <div>
                  {/* Driver Header */}
                  <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-lg shadow-inner">
                        👤
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-200 text-sm">{del.driverName}</h4>
                        <div className="flex items-center gap-1.5 text-[10px] text-slate-400 mt-0.5">
                          <Phone className="w-3 h-3 text-cyan-400" />
                          <span className="font-sans font-medium">{del.driverPhone}</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className={`text-[9px] uppercase px-2 py-1 rounded-full font-bold tracking-widest ${
                        isFinished 
                          ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' 
                          : 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 animate-pulse'
                      }`}>
                        {del.status}
                      </span>
                      {!isFinished ? (
                        <p className="text-[10px] text-cyan-400 font-mono mt-1 font-semibold">{del.etaMinutes} mins ETA</p>
                      ) : (
                        <p className="text-[10px] text-emerald-400 font-mono mt-1 font-semibold">Claim Completed</p>
                      )}
                    </div>
                  </div>

                  {/* Parcel detail info */}
                  <div className="grid grid-cols-2 gap-3 mb-5 font-mono text-[11px] text-slate-400">
                    <div className="bg-slate-950 p-2.5 rounded-xl border border-white/5">
                      <span className="text-[9px] text-slate-500 block uppercase font-sans font-bold tracking-wider mb-0.5">Surplus Mapped</span>
                      <strong className="text-slate-200 block truncate">{del.donationName}</strong>
                      <span className="text-[10px] text-slate-400">{del.restaurantName}</span>
                    </div>

                    <div className="bg-slate-950 p-2.5 rounded-xl border border-white/5">
                      <span className="text-[9px] text-slate-500 block uppercase font-sans font-bold tracking-wider mb-0.5">Destination</span>
                      <strong className="text-slate-200 block truncate">{del.ngoName}</strong>
                      <span className="text-[10px] text-slate-400">Humanitarian Shelter</span>
                    </div>
                  </div>

                  {/* Route Steps Visual Progress Indicator */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-[11px] text-slate-450 mb-1">
                      <span className="font-bold uppercase tracking-wider text-slate-400">Progress Tracker</span>
                      <span className="font-mono text-cyan-400 font-semibold">{del.progressPercentage}%</span>
                    </div>

                    <div className="w-full bg-slate-950 h-2.5 rounded-full relative overflow-hidden border border-white/5 shadow-inner">
                      <motion.div
                        className="bg-gradient-to-r from-cyan-500 to-emerald-500 h-full rounded-full"
                        animate={{ width: `${del.progressPercentage}%` }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </div>

                  {/* Step Sequence Path display */}
                  <div className="bg-slate-950 px-3.5 py-3 rounded-2xl border border-white/5 mb-5">
                    <span className="text-[9px] text-slate-500 uppercase font-sans font-bold tracking-wider block mb-2">Simulated Dijkstra node sequence</span>
                    <div className="flex items-center gap-1.5 flex-wrap font-mono text-[10px]">
                      {del.routeNodes.map((n, i) => (
                        <div key={i} className="flex items-center gap-1">
                          <span className={`${
                            i === 0 
                              ? 'text-sky-300' 
                              : i === del.routeNodes.length - 1 
                                ? 'text-emerald-300' 
                                : 'text-slate-400'
                          } font-bold`}>
                            {n}
                          </span>
                          {i < del.routeNodes.length - 1 && <span className="text-slate-600">→</span>}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Simulation Trigger button */}
                {!isFinished ? (
                  <button
                    onClick={() => onSimulateStep(del.id)}
                    className="w-full py-3.5 bg-cyan-500/10 hover:bg-cyan-500 hover:text-slate-900 border border-cyan-500/30 text-cyan-400 font-bold tracking-wide uppercase text-xs rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Compass className="w-4 h-4 animate-pulse" />
                    <span>Run route simulation step</span>
                  </button>
                ) : (
                  <div className="w-full flex gap-2">
                    <div className="flex-1 py-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold uppercase text-[9px] rounded-xl flex items-center justify-center gap-1 text-center">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      <span>Successfully Logged</span>
                    </div>
                    <button
                      onClick={() => setAnalyticsModal(del)}
                      className="flex-1 py-3 bg-purple-500/10 hover:bg-purple-500 hover:text-white border border-purple-500/30 text-purple-400 font-bold tracking-wide uppercase text-[9px] rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1"
                    >
                      <ChartColumn className="w-3 h-3" />
                      <span>View Analytics</span>
                    </button>
                  </div>
                )}
              </div>
            );
          })}

        </div>
      )}

      <AnimatePresence>
        {analyticsModal && (
          <motion.div
            className="fixed inset-0 bg-[#050608]/90 backdrop-blur-xl z-[100] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="w-full max-w-2xl glass-panel p-8 rounded-3xl border border-cyan-500/30 shadow-[0_0_50px_rgba(6,182,212,0.15)] relative overflow-hidden"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
            >
              {/* Background Glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2" />
              
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-2 text-cyan-400">
                    <ChartColumn className="w-5 h-5" />
                    <span className="text-xs font-mono uppercase tracking-widest font-bold">Post-Delivery Analytics Sheet</span>
                  </div>
                  <h3 className="text-2xl font-extrabold text-white">Mission Summary</h3>
                </div>
                <button
                  onClick={() => setAnalyticsModal(null)}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-slate-400 border border-white/10 transition-colors cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                <div className="bg-slate-900/50 p-4 rounded-2xl border border-white/5">
                  <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block mb-1">Ranger Deployed</span>
                  <p className="text-white font-medium">{analyticsModal.driverName}</p>
                </div>
                <div className="bg-slate-900/50 p-4 rounded-2xl border border-white/5">
                  <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block mb-1">Target Locations</span>
                  <p className="text-white font-medium truncate" title={analyticsModal.ngoName}>{analyticsModal.ngoName}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-8 text-center">
                <div className="glass p-4 rounded-2xl border border-cyan-500/20">
                  <Heart className="w-6 h-6 text-pink-400 mx-auto mb-2" />
                  <span className="text-3xl font-extrabold text-white font-mono drop-shadow-[0_0_8px_rgba(244,63,94,0.4)]">
                    +150
                  </span>
                  <span className="block text-[9px] uppercase tracking-wider text-slate-400 mt-1">Lives Impacted</span>
                </div>
                <div className="glass p-4 rounded-2xl border border-emerald-500/20">
                  <Factory className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
                  <span className="text-3xl font-extrabold text-white font-mono drop-shadow-[0_0_8px_rgba(16,185,129,0.4)]">
                    45 kg
                  </span>
                  <span className="block text-[9px] uppercase tracking-wider text-slate-400 mt-1">Food Saved</span>
                </div>
                <div className="glass p-4 rounded-2xl border border-purple-500/20">
                  <Leaf className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                  <span className="text-3xl font-extrabold text-white font-mono drop-shadow-[0_0_8px_rgba(168,85,247,0.4)]">
                    112 kg
                  </span>
                  <span className="block text-[9px] uppercase tracking-wider text-slate-400 mt-1">CO₂ Prevented</span>
                </div>
              </div>

              <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-xl p-4 flex items-start gap-3">
                <Award className="w-6 h-6 text-cyan-400 shrink-0" />
                <p className="text-xs text-cyan-100 leading-relaxed">
                  <strong>ADA Logic Success:</strong> The multi-stop graph traversal algorithm successfully routed the ranger through 
                  <span className="text-white font-mono px-1 font-bold">{analyticsModal.routeNodes.length}</span> nodes, 
                  minimizing travel time while serving multiple deficit hotspots in a single efficient run.
                </p>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
