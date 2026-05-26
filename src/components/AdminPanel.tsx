/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, ShieldAlert, Cpu, Activity, UserCheck, Eye, Trash2, Heart, Database } from 'lucide-react';
import { MapNode } from '../types';

interface AdminPanelProps {
  emergencyActive: boolean;
  onToggleEmergency: (active: boolean) => void;
  nodes: any[];
}

export default function AdminPanel({ emergencyActive, onToggleEmergency, nodes }: AdminPanelProps) {
  
  // Simulated approvals queue
  const [approvalList, setApprovalList] = useState([
    { id: 'NGO-REQ-9', name: 'SafeHaven Refugee Tent', capacity: 180, contact: '+1-555-0019', reqDate: 'Just now' },
    { id: 'NGO-REQ-4', name: 'Grace Kitchen Outreach', capacity: 85, contact: '+1-555-4421', reqDate: '3 hrs ago' }
  ]);

  // Simulated Fraud log checks
  const fraudLogs = [
    { id: 'F-120', item: 'Spoil notice filed > 12h post claim', source: 'R3 Metro Foods', severity: 'low', outcome: 'auto-dismiss' },
    { id: 'F-122', item: 'Duplicate weight record mismatch detector', source: 'R2 Sourdough Bakery', severity: 'medium', outcome: 'pending audit' },
    { id: 'F-125', item: 'Spike discrepancy in meal portions request', source: 'N1 Hope Shelter', severity: 'critical', outcome: 'temporary throttle' }
  ];

  const handleApprove = (id: string) => {
    setApprovalList(prev => prev.filter(item => item.id !== id));
  };

  const handleDecline = (id: string) => {
    setApprovalList(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div id="admin-panel-container" className="w-full max-w-6xl mx-auto py-8 px-4 text-left relative z-10">
      
      {/* Page Title Header */}
      <div className="mb-8" id="admin-header">
        <div className="flex items-center gap-1.5 mb-1.5 text-cyan-400 text-xs font-mono uppercase tracking-wider">
          <Database className="w-4 h-4 animate-spin" />
          <span>Central Command Desk</span>
        </div>
        <h2 className="text-3xl font-extrabold text-white tracking-tight leading-none">
          Operations &amp; Security Control
        </h2>
        <p className="text-slate-400 text-xs md:text-sm mt-1 max-w-xl">
          Conduct fraud auditing, review shelter partner onboarding applications, and regulate global crisis allocation parameters.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="admin-main-grid">
        
        {/* Left column: Crisis controller and telemetry (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Disaster toggle card */}
          <div className="glass-panel p-5 rounded-3xl border-white/5 relative overflow-hidden" id="admin-disaster-toggle">
            <div className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${emergencyActive ? 'from-red-500 to-orange-500' : 'from-cyan-500 to-sky-500'}`} />

            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-[10px] text-slate-500 uppercase tracking-wider block font-bold">Emergency Switchboard</span>
                <h3 className="text-[15px] font-bold text-slate-100 mt-0.5">Critical Disaster Trigger</h3>
              </div>
              <div className={`p-2 rounded-xl bg-white/5 border ${emergencyActive ? 'border-red-500/30 text-red-400' : 'border-white/5 text-slate-400'}`}>
                {emergencyActive ? <ShieldAlert className="w-4.5 h-4.5 animate-bounce" /> : <ShieldCheck className="w-4.5 h-4.5" />}
              </div>
            </div>

            <div className="flex flex-col gap-2 mb-5">
              <div className="flex items-center gap-2 p-1.5 rounded-lg bg-red-500/5 border border-red-500/10">
                <span className="text-sm">🗺️</span>
                <span className="text-[10px] text-slate-400">Routes bypass normal traffic via threat edges</span>
              </div>
              <div className="flex items-center gap-2 p-1.5 rounded-lg bg-orange-500/5 border border-orange-500/10">
                <span className="text-sm">🔥</span>
                <span className="text-[10px] text-slate-400">All NGO urgency states forced to <strong className="text-orange-400">CRITICAL</strong></span>
              </div>
              <div className="flex items-center gap-2 p-1.5 rounded-lg bg-cyan-500/5 border border-cyan-500/10">
                <span className="text-sm">🚨</span>
                <span className="text-[10px] text-slate-400">Restricted Emergency Hubs come online</span>
              </div>
            </div>

            <button
              onClick={() => onToggleEmergency(!emergencyActive)}
              className={`w-full py-5 text-[11px] sm:text-xs font-black tracking-widest uppercase rounded-2xl border-2 transition-all cursor-pointer flex flex-col items-center justify-center gap-2 ${
                emergencyActive 
                  ? 'bg-red-600 hover:bg-red-500 text-white border-red-400 shadow-[0_0_30px_rgba(220,38,38,0.5)] animate-pulse' 
                  : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-red-500/20 hover:border-red-500/50 shadow-lg group'
              }`}
            >
              <div className={`p-3 rounded-full transition-all ${emergencyActive ? 'bg-white/20' : 'bg-red-500/10 group-hover:bg-red-500/20 group-hover:scale-110'}`}>
                <ShieldAlert className={`w-8 h-8 ${emergencyActive ? 'text-white' : 'text-red-500'}`} />
              </div>
              <span>{emergencyActive ? 'DEACTIVATE EMERGENCY STATUS' : 'ENGAGE DISASTER RESPONSE DESIGN'}</span>
            </button>
          </div>

          {/* Telemetry card */}
          <div className="glass-panel p-5 rounded-3xl border-white/5" id="admin-telemetry">
            <h3 className="text-xs uppercase font-bold tracking-wider text-slate-200 mb-4 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-cyan-400" />
              <span>System Hardware Telemetry</span>
            </h3>

            <div className="space-y-3.5 text-xs">
              <div>
                <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
                  <span>Dijkstra Matrix Core Processor load (CPU)</span>
                  <span className="text-emerald-400 font-bold">12.5%</span>
                </div>
                <div className="bg-slate-950 h-1.5 rounded-full overflow-hidden border border-white/5">
                  <div className="bg-cyan-500 h-full w-[12.5%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
                  <span>SQLite / Memory Database Allocated Capacity</span>
                  <span className="text-emerald-400 font-bold">4.21 MB</span>
                </div>
                <div className="bg-slate-950 h-1.5 rounded-full overflow-hidden border border-white/5">
                  <div className="bg-emerald-500 h-full w-[25%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
                  <span>Gemini AI API Roundtrip Ping Latency</span>
                  <span className="text-emerald-400 font-bold">340 ms</span>
                </div>
                <div className="bg-slate-950 h-1.5 rounded-full overflow-hidden border border-white/5">
                  <div className="bg-purple-500 h-full w-[45%]" />
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right column: approvals and fraud checks (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          {/* NGO Approvals requests */}
          <div className="glass-panel p-5 rounded-3xl border-white/5 flex-1 select-none" id="admin-onboarding-queue">
            <h3 className="text-xs uppercase font-bold tracking-wider text-slate-200 mb-4 flex items-center gap-2">
              <UserCheck className="w-4.5 h-4.5 text-cyan-400" />
              <span>NGO Onboarding Registrations Queue</span>
            </h3>

            <div className="space-y-3">
              {approvalList.length === 0 ? (
                <div className="text-center py-8 text-slate-500 text-xs">
                  All shelter partner onboarding applications are cleared.
                </div>
              ) : (
                approvalList.map((item, idx) => (
                  <div
                    key={item.id}
                    className="p-3 sm:p-4 bg-slate-950/80 rounded-2xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all hover:border-cyan-500/30"
                    id={`approval-row-${item.id}`}
                  >
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-cyan-500/10 flex items-center justify-center text-lg sm:text-xl shrink-0 border border-cyan-500/20 shadow-inner">
                        {idx === 0 ? '🏕️' : '🍲'}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-100 text-xs sm:text-sm">{item.name}</h4>
                        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-1.5">
                          <span className="text-[9px] sm:text-[10px] bg-slate-900 px-1.5 sm:px-2 py-0.5 rounded text-slate-400 font-mono">📱 {item.contact}</span>
                          <span className="text-[9px] sm:text-[10px] text-cyan-400 font-semibold">{item.reqDate}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4 shrink-0 border-t sm:border-t-0 border-white/5 pt-3 sm:pt-0">
                      <div className="text-left sm:text-right mr-0 sm:mr-2">
                        <span className="text-[8px] sm:text-[9px] uppercase tracking-widest text-slate-500 block mb-0.5 font-bold">Capacity</span>
                        <div className="flex items-center gap-1.5">
                           <div className="w-12 sm:w-16 h-1.5 bg-slate-900 rounded-full overflow-hidden">
                             <div className="bg-cyan-400 h-full" style={{ width: `${Math.min(100, item.capacity / 2)}%` }}></div>
                           </div>
                           <span className="text-[9px] sm:text-[10px] font-mono font-bold text-white">{item.capacity}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleApprove(item.id)}
                          className="bg-emerald-500/10 hover:bg-emerald-500 hover:text-slate-950 text-emerald-400 font-bold px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl border border-emerald-500/25 transition-all text-[10px] sm:text-[11px] cursor-pointer"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleDecline(item.id)}
                          className="bg-red-500/10 hover:bg-red-500 hover:text-white text-red-400 font-bold px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl border border-red-500/25 transition-all text-[10px] sm:text-[11px] cursor-pointer"
                        >
                          Decline
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* AI Security Fraud audits */}
          <div className="glass-panel p-5 rounded-3xl border-white/5" id="admin-fraud-center">
            <h3 className="text-xs uppercase font-bold tracking-wider text-red-400 mb-4 flex items-center gap-2">
              <ShieldAlert className="w-4.5 h-4.5" />
              <span>Fraud Detection System Security Logs</span>
            </h3>

            <div className="space-y-2.5 text-xs">
              {fraudLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-3 bg-slate-950 border border-white/5 rounded-xl font-mono text-[11px] flex justify-between items-center gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-slate-500 font-bold">{log.id}</span>
                      <strong className="text-slate-300">{log.source}</strong>
                    </div>
                    <span className="block text-slate-500 text-[10px] mt-0.5">{log.item}</span>
                  </div>

                  <div className="text-right shrink-0">
                    <span className={`text-[9px] uppercase px-2 py-1 rounded font-bold flex items-center justify-center gap-1 w-20 ml-auto border ${
                      log.severity === 'critical' ? 'bg-red-500/15 text-red-400 border-red-500/30' : 
                      log.severity === 'medium' ? 'bg-orange-500/15 text-orange-400 border-orange-500/30' : 
                      'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                    }`}>
                      {log.severity === 'critical' ? '🚨 CRITICAL' : log.severity === 'medium' ? '⚠️ MEDIUM' : '✅ LOW'}
                    </span>
                    <span className="block text-[9.5px] text-cyan-400 mt-1.5 font-semibold capitalize">{log.outcome}</span>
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
