/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Landmark, ArrowRightLeft, AlertTriangle, ShieldCheck, Soup, PlusCircle, Users, BellRing, Settings } from 'lucide-react';
import { FoodDonation, FoodRequest } from '../types';

interface NgoDashboardProps {
  donations: FoodDonation[];
  requests: FoodRequest[];
  onAddRequest: (newReq: any) => void;
  onMatchInstant: (donationId: string, ngoId: string) => void;
  ngoId: string;
}

export default function NgoDashboard({ donations, requests, onAddRequest, onMatchInstant, ngoId }: NgoDashboardProps) {
  const [formValues, setFormValues] = useState({
    foodCategory: 'cooked',
    quantityRequested: '',
    urgency: 'critical'
  });

  const [errors, setErrors] = useState<string[]>([]);
  const [successMsg, setSuccessMsg] = useState('');

  // Filtering lists
  const myRequests = requests.filter(r => r.ngoId === ngoId);
  const availableDonations = donations.filter(d => d.status === 'available');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: string[] = [];
    if (!formValues.quantityRequested || Number(formValues.quantityRequested) <= 0) {
      errs.push('Requested portions count must be a non-zero positive integer multiplier.');
    }

    if (errs.length > 0) {
      setErrors(errs);
      return;
    }

    setErrors([]);
    onAddRequest(formValues);
    setSuccessMsg('Surplus request successfully broadcasted! Matching algorithm scored triggers immediately.');
    setTimeout(() => setSuccessMsg(''), 5000);

    setFormValues({
      foodCategory: 'cooked',
      quantityRequested: '',
      urgency: 'critical'
    });
  };

  return (
    <div id="ngo-container" className="w-full max-w-6xl mx-auto py-8 px-4 text-left relative z-10">
      
      {/* Page Title Header */}
      <div className="mb-8" id="ngo-header">
        <div className="flex items-center gap-1.5 mb-1.5 text-cyan-400 text-xs font-mono uppercase tracking-wider">
          <Soup className="w-4 h-4 animate-pulse" />
          <span>Shelter Recovery Hub</span>
        </div>
        <h2 className="text-3xl font-extrabold text-white tracking-tight leading-none">
          NGO Humanitarian Center
        </h2>
        <p className="text-slate-400 text-xs md:text-sm mt-1 max-w-xl">
          Register food deficits, trace near-mile surplus listings, and claim direct deliveries powered by shortest-path Dijkstra algorithms.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="ngo-grid">
        
        {/* Post new Request Module (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Deficit registration glass card */}
          <div className="glass-panel p-5 rounded-3xl border-white/5 relative">
            <h3 className="text-md font-bold text-slate-100 flex items-center gap-2 mb-4">
              <PlusCircle className="text-cyan-400 w-4.5 h-4.5" />
              <span>Broadcast Meal Shortage Alert</span>
            </h3>

            <AnimatePresence>
              {errors.length > 0 && (
                <motion.div
                  className="bg-red-500/10 border border-red-500/30 rounded-xl p-3 mb-4 text-xs text-red-200"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                    <div>
                      <span className="font-semibold">Input Requirements:</span>
                      <ul className="list-disc pl-4 mt-1">
                        {errors.map((err, i) => <li key={i}>{err}</li>)}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}

              {successMsg && (
                <motion.div
                  className="bg-emerald-500/15 border border-emerald-500/30 rounded-xl p-3 mb-4 text-xs text-emerald-200 flex items-start gap-2 glow-emerald"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{successMsg}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="mb-4">
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-2">Target Food Category</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {[
                    { val: 'cooked', label: 'Prepared', icon: '🍲', sub: 'Warm / Packaged' },
                    { val: 'raw', label: 'Raw / Pantry', icon: '🥦', sub: 'Staples' },
                    { val: 'bakery', label: 'Bakery', icon: '🥖', sub: 'Bread & Goods' },
                    { val: 'any', label: 'Any', icon: '✨', sub: 'Consumable Stock' }
                  ].map(opt => (
                    <div
                      key={opt.val}
                      onClick={() => setFormValues({ ...formValues, foodCategory: opt.val })}
                      className={`cursor-pointer rounded-lg p-2 border transition-all flex flex-col items-center justify-center gap-1 text-center ${
                        formValues.foodCategory === opt.val
                          ? 'border-cyan-500/50 bg-cyan-500/10 shadow-[0_0_10px_rgba(6,182,212,0.1)] text-cyan-400'
                          : 'border-white/5 bg-slate-900/50 hover:bg-white/5 text-slate-300'
                      }`}
                    >
                      <span className="text-xl mb-1">{opt.icon}</span>
                      <span className="text-[11px] font-bold">{opt.label}</span>
                      <span className="text-[9px] text-slate-500">{opt.sub}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Deficit meals required (Portions)</label>
                <input
                  type="number"
                  placeholder="e.g. 100"
                  value={formValues.quantityRequested}
                  onChange={(e) => setFormValues({ ...formValues, quantityRequested: e.target.value })}
                  className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400 font-mono font-semibold"
                />
              </div>

              <div className="mt-4 mb-2">
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-2">Alert urgency state</label>
                <div className="flex flex-col gap-2">
                  {[
                    { val: 'critical', label: 'CRITICAL EMERGENCY', desc: 'Severe Shortage - Immediate Need', icon: '🚨', color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/40' },
                    { val: 'medium', label: 'MEDIUM PRIORITY', desc: 'Daily Stock Runout - Needed Soon', icon: '⚠️', color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/40' },
                    { val: 'low', label: 'LOW STABILIZED', desc: 'Standby Collection - Routine', icon: '🟢', color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/40' }
                  ].map(opt => (
                    <div
                      key={opt.val}
                      onClick={() => setFormValues({ ...formValues, urgency: opt.val })}
                      className={`cursor-pointer rounded-lg p-2 px-3 border transition-all flex items-center justify-between ${
                        formValues.urgency === opt.val
                          ? `${opt.bg}`
                          : 'border-white/5 bg-slate-900/50 hover:bg-white/5'
                      }`}
                    >
                      <div>
                        <span className={`text-[11px] font-extrabold block ${formValues.urgency === opt.val ? opt.color : 'text-slate-300'}`}>{opt.label}</span>
                        <span className="text-[10px] text-slate-500">{opt.desc}</span>
                      </div>
                      <span className="text-lg">{opt.icon}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl font-bold bg-gradient-to-r from-red-500 to-orange-500 hover:from-white hover:to-orange-400 shadow-xl text-slate-950 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <BellRing className="w-4 h-4 text-slate-950 shrink-0" />
                <span>Broadcast Critical Deficit</span>
              </button>
            </form>
          </div>

          {/* Broadcast alert history logs view */}
          <div className="glass-panel p-5 rounded-3xl border-white/5 flex-1 max-h-[220px] overflow-y-auto">
            <h3 className="text-xs uppercase font-bold tracking-wider text-slate-200 mb-3">Deficit Log</h3>
            <div className="space-y-2 text-xs">
              {myRequests.length === 0 ? (
                <p className="text-slate-500 py-4">No requests broadcasted.</p>
              ) : (
                myRequests.map(r => (
                  <div key={r.id} className="p-2.5 bg-slate-950 rounded-lg flex items-center justify-between border border-white/5 font-mono text-[11px]">
                    <div>
                      <span className="font-bold text-slate-200">{r.quantityRequested} {r.foodCategory} Deficit</span>
                      <span className="block text-slate-500 text-[9px] mt-0.5">{new Date(r.createdAt).toLocaleTimeString()}</span>
                    </div>

                    <span className={`text-[9px] uppercase px-1.5 py-0.5 rounded font-bold ${
                      r.urgency === 'critical' ? 'bg-red-500/10 text-red-400' : 'bg-orange-500/10 text-orange-450'
                    }`}>
                      {r.urgency}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Catalog of available surplus food nearby (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="glass-panel p-5 rounded-3xl border-white/5 flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-md font-bold text-slate-100 flex items-center gap-2">
                <Soup className="text-emerald-400 w-4.5 h-4.5" />
                <span>Available Food Surplus Catalog</span>
              </h3>
              <span className="text-[10px] font-semibold text-slate-400 bg-white/5 px-2 py-0.5 rounded leading-normal">
                Matches Available: {availableDonations.length}
              </span>
            </div>

            <div className="overflow-y-auto max-h-[440px] space-y-3 flex-1 pr-1" id="available-surplus-catalogs">
              {availableDonations.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-28 text-slate-500 text-center">
                  <soup-icon className="w-12 h-12 text-slate-600 mb-2" />
                  <p className="text-xs">All surplus listings are fully allocated or delivered.</p>
                </div>
              ) : (
                availableDonations.map((item) => {
                  const hrsRemaining = Math.max(0, Math.round((new Date(item.expiryTime).getTime() - Date.now()) / 3600000));
                  const isSoon = hrsRemaining < 4;

                  return (
                    <div
                      key={item.id}
                      className="p-4 bg-slate-900/40 rounded-2xl border border-white/5 hover:border-cyan-500/30 flex flex-col md:flex-row justify-between md:items-center gap-4 text-xs"
                      id={`catalog-row-${item.id}`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-100 text-sm truncate block">{item.foodName}</span>
                          <span className={`text-[9px] uppercase px-1.5 py-0.5 rounded font-extrabold ${
                            isSoon ? 'bg-red-500/10 text-red-400 animate-pulse' : 'bg-cyan-500/10 text-cyan-400'
                          }`}>
                            {isSoon ? 'CRITICAL EXPIRY' : `${hrsRemaining} Hours left`}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 font-semibold mt-1">From: {item.restaurantName}</p>

                        <div className="flex items-center gap-3.5 text-[10px] text-slate-400 mt-2 font-mono bg-slate-950 px-2.5 py-1 rounded w-fit">
                          <span>Qty: <strong class="text-white">{item.quantity} Portions</strong></span>
                          <span>•</span>
                          <span>Weight: {item.weightKg} kg</span>
                          <span>•</span>
                          <span>Pack: {item.packagingStatus}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => onMatchInstant(item.id, ngoId)}
                        className="shrink-0 md:self-center flex items-center justify-center gap-1 bg-cyan-500/10 hover:bg-cyan-500 text-cyan-400 hover:text-slate-900 font-bold text-xs py-2.5 px-4 rounded-xl border border-cyan-500/25 transition-all cursor-pointer hover:shadow-lg hover:shadow-cyan-500/10"
                      >
                        <ArrowRightLeft className="w-3.5 h-3.5 font-bold" />
                        <span>Match Dispatch</span>
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
