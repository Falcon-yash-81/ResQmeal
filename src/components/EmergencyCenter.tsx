/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, Users, Landmark, Send, CheckCircle2, Siren, HelpCircle } from 'lucide-react';
import { EmergencyReport } from '../types';

interface EmergencyCenterProps {
  emergencies: EmergencyReport[];
  onAddEmergency: (newEm: any) => void;
  onAllocateRapidMeals: (reportId: string, qty: number) => void;
  emergencyActive: boolean;
}

export default function EmergencyCenter({ emergencies, onAddEmergency, onAllocateRapidMeals, emergencyActive }: EmergencyCenterProps) {
  
  // New report inputs
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [locationName, setLocationName] = useState('');
  const [affectedPeople, setAffectedPeople] = useState('');
  const [mealsNeeded, setMealsNeeded] = useState('');
  const [success, setSuccess] = useState('');

  // Local simulated volunteers list
  const volunteers = [
    { name: 'Dr. Jane Foster', role: 'Medical / Diets Liaison', sector: 'Sector B (River Bypass)', status: 'On Route' },
    { name: 'Kenji Sato', role: 'Heavy Cargo Trucker', sector: 'Sector A (Central)', status: 'Awaiting Match' },
    { name: 'Amara Diop', role: 'Pantry coordinator', sector: 'Crisis Depot H1', status: 'Active' }
  ];

  const handleCreateReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !locationName) return;

    onAddEmergency({
      title,
      description,
      locationName,
      affectedPeople: Number(affectedPeople) || 120,
      mealsNeeded: Number(mealsNeeded) || 300,
      lat: 37.7725 + (Math.random() - 0.5) * 0.02,
      lng: -122.4221 + (Math.random() - 0.5) * 0.02,
    });

    setSuccess('Emergency report successfully published to ResQMeal dispatch controllers!');
    setTimeout(() => setSuccess(''), 5000);

    setTitle('');
    setDescription('');
    setLocationName('');
    setAffectedPeople('');
    setMealsNeeded('');
  };

  return (
    <div id="emergency-area-container" className="w-full max-w-6xl mx-auto py-8 px-4 text-left relative z-10">
      
      {/* Page Title Header */}
      <div className="mb-8" id="disaster-header">
        <div className="flex items-center gap-1.5 mb-1.5 text-red-400 text-xs font-mono uppercase tracking-widest animate-bounce">
          <Siren className="w-4 h-4" />
          <span>Rapid Disaster Response Grid</span>
        </div>
        <h2 className="text-3xl font-extrabold text-white tracking-tight leading-none">
          Active Crisis Coordinate Central
        </h2>
        <p className="text-slate-400 text-xs md:text-sm mt-1 max-w-xl">
          Conduct crowd-sourced disaster alerts auditing, coordinate mobile volunteer fleets, and fast-track meal allocations below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="emergency-main-layout">
        
        {/* Left column: report alerts form (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="glass-panel p-5 rounded-3xl border-red-500/10">
            <h3 className="text-md font-bold text-slate-100 flex items-center gap-2 mb-4">
              <ShieldAlert className="text-red-400 w-4.5 h-4.5 animate-pulse" />
              <span>Broadcast New Disaster Alert</span>
            </h3>

            {success && (
              <div className="p-3 bg-emerald-500/15 border border-emerald-500/30 text-emerald-200 text-xs rounded-xl mb-4 flex items-center gap-2 glow-emerald">
                <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400" />
                <span>{success}</span>
              </div>
            )}

            <form onSubmit={handleCreateReport} className="space-y-4 text-xs font-medium">
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Impact Title</label>
                <input
                  type="text"
                  placeholder="e.g. Flood Displacement Evac Shelter"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-red-400"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Impact Situation report</label>
                <textarea
                  placeholder="Detailed observations on affected families, structural damage, or dry ration requirements..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-red-400 resize-none"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Geo/Sector Sector location</label>
                <input
                  type="text"
                  placeholder="e.g. Harbor Transit Arena Depot"
                  value={locationName}
                  onChange={(e) => setLocationName(e.target.value)}
                  className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-red-400"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Inhabitants Count</label>
                  <input
                    type="number"
                    placeholder="e.g. 240"
                    value={affectedPeople}
                    onChange={(e) => setAffectedPeople(e.target.value)}
                    className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 text-white placeholder-slate-600 font-mono font-semibold focus:outline-none focus:border-red-400"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1 font-sans">Initial Meal Deficit</label>
                  <input
                    type="number"
                    placeholder="e.g. 500"
                    value={mealsNeeded}
                    onChange={(e) => setMealsNeeded(e.target.value)}
                    className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 text-white placeholder-slate-600 font-mono font-semibold focus:outline-none focus:border-red-400"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl font-bold bg-gradient-to-r from-red-500 to-orange-500 hover:from-white hover:to-orange-400 text-slate-950 shadow-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>Broadcast Alert Coordinates</span>
                <Send className="w-4 h-4 shrink-0 text-slate-950" />
              </button>
            </form>
          </div>
        </div>

        {/* Right column: crisis feeds list (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          {/* Incoming reports feeds */}
          <div className="glass-panel p-5 rounded-3xl border-white/5 flex-1 select-none">
            <h3 className="text-xs uppercase font-bold tracking-wider text-slate-200 mb-4 flex items-center gap-2">
              <Siren className="w-4 h-4 text-red-400 animate-pulse" />
              <span>Live Disaster/Crisis Feeds</span>
            </h3>

            <div className="space-y-4 max-h-[280px] overflow-y-auto pr-1">
              {emergencies.map((em) => (
                <div
                  key={em.id}
                  className="p-4 bg-slate-900/40 rounded-2xl border border-red-500/10 flex flex-col md:flex-row justify-between gap-4 text-xs"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <h4 className="font-bold text-white text-sm truncate block">{em.title}</h4>
                      <span className="bg-red-500/10 text-red-400 text-[9px] uppercase font-extrabold px-1.5 py-0.5 rounded leading-normal border border-red-500/20">
                        {em.urgency}
                      </span>
                    </div>
                    <p className="text-[11.5px] text-slate-450 mt-1 max-w-lg leading-relaxed">{em.description}</p>
                    <p className="text-[10px] text-slate-500 mt-2 font-mono">Location coordinates: {em.locationName}</p>
                  </div>

                  <div className="text-right shrink-0 flex flex-col justify-between items-end border-t md:border-t-0 border-white/5 pt-2.5 md:pt-0">
                    <div className="text-right font-mono text-[11px] text-slate-400">
                      <span className="text-[9px] text-slate-500 uppercase font-sans font-bold block">Meals Required</span>
                      <strong className="text-cyan-400">{em.mealsNeeded} Portions</strong>
                    </div>

                    <button
                      onClick={() => onAllocateRapidMeals(em.id, em.mealsNeeded)}
                      className="mt-3 bg-red-500/20 hover:bg-red-500 hover:text-slate-950 text-red-200 border border-red-500/30 font-bold px-3 py-2 rounded-xl transition-all cursor-pointer text-[11px]"
                    >
                      Allocate Food
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Incident response mobilizers task division */}
          <div className="glass-panel p-5 rounded-3xl border-white/5">
            <h3 className="text-xs uppercase font-bold tracking-wider text-slate-200 mb-3 flex items-center gap-2">
              <Users className="w-4 h-4 text-cyan-400" />
              <span>Incident Response Mobile Volunteer Fleet</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {volunteers.map((vol, i) => (
                <div key={i} className="p-3 bg-slate-950 rounded-xl border border-white/5 text-xs flex gap-3 items-center">
                  <div className="w-12 h-12 rounded-full bg-slate-900 border border-white/10 flex items-center justify-center shrink-0 shadow-inner">
                    <span className="text-2xl">{i === 0 ? '👩‍⚕️' : i === 1 ? '🚚' : '📦'}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-slate-200 truncate">{vol.name}</h4>
                    <p className="text-cyan-400 text-[9.5px] font-mono mt-0.5 truncate">{vol.role}</p>
                    <div className="flex items-center justify-between mt-1.5">
                      <p className="text-slate-500 text-[9px] truncate">{vol.sector}</p>
                      <span className="inline-flex items-center gap-1 text-[9px] text-emerald-400 font-bold font-mono">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                        <span>{vol.status}</span>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
