/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import {
  Home,
  MapPinned,
  UtensilsCrossed,
  Bell,
  Route,
  ChartColumn,
  ShieldCheck,
  UserRound,
  Settings
} from 'lucide-react';

interface FloatingDockProps {
  currentView: string;
  onViewChange: (view: string) => void;
  emergencyActive: boolean;
}

export default function FloatingDock({ currentView, onViewChange, emergencyActive }: FloatingDockProps) {
  const menuItems = [
    { id: 'landing', label: 'Home Feed', icon: Home },
    { id: 'map', label: 'Live City Map', icon: MapPinned },
    { id: 'donations', label: 'Food Upload & Catalog', icon: UtensilsCrossed },
    { id: 'emergencies', label: 'Emergency Alerts', icon: Bell },
    { id: 'tracking', label: 'Route Dispatch Tracking', icon: Route },
    { id: 'algorithms', label: 'ADA Solver Lab', icon: ShieldCheck },
    { id: 'analytics', label: 'SaaS Analytics', icon: ChartColumn },
    { id: 'auth', label: 'Access Portal', icon: UserRound },
    { id: 'admin', label: 'Admin Command', icon: Settings }
  ];

  return (
    <div
      id="dock-outer-wrapper"
      className="fixed top-4 right-4 z-50 md:top-6 md:right-6 max-w-full opacity-30 hover:opacity-100 transition-opacity duration-500"
    >
      <motion.div
        id="dock-panel"
        className={`glass-panel flex items-center gap-1.5 md:gap-3 px-3 py-2 md:px-5 md:py-3 rounded-full transition-shadow duration-500 shadow-2xl ${
          emergencyActive 
            ? 'border-red-500/40 shadow-red-500/10' 
            : 'border-cyan-500/20 shadow-cyan-500/5'
        }`}
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', damping: 15 }}
      >
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;

          return (
            <div key={item.id} className="relative group" id={`dock-item-${item.id}`}>
              <motion.button
                onClick={() => {
                  const section = document.getElementById(item.id);
                  if (section) {
                    section.scrollIntoView({ behavior: 'smooth' });
                  }
                  onViewChange(item.id);
                }}
                className={`p-2 md:p-3 rounded-full relative flex items-center justify-center transition-all duration-300 ${
                  isActive
                    ? emergencyActive
                      ? 'bg-red-500/20 text-red-400'
                      : 'bg-cyan-500/20 text-cyan-400'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
              >
                {/* Active glow backing */}
                {isActive && (
                  <motion.div
                    layoutId="activeGlow"
                    className={`absolute inset-0 rounded-full blur-sm opacity-60 pointer-events-none -z-10 ${
                      emergencyActive ? 'bg-red-500' : 'bg-cyan-400'
                    }`}
                    transition={{ type: 'spring', damping: 20 }}
                  />
                )}

                <Icon className="w-4 h-4 md:w-5 md:h-5" />

                {/* Micro active dot under active icon */}
                {isActive && (
                  <span
                    className={`absolute bottom-1 w-1 h-1 rounded-full ${
                      emergencyActive ? 'bg-red-400' : 'bg-cyan-400'
                    }`}
                  />
                )}
              </motion.button>

              {/* Tooltip on hovering dock item */}
              <div className="absolute right-1/2 translate-x-1/2 top-full mt-2.5 opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 pointer-events-none transition-all duration-300 z-50">
                <div className="glass-panel px-2.5 py-1 rounded-md text-[11px] font-medium text-slate-200 tracking-wider whitespace-nowrap shadow-xl border-white/5">
                  {item.label}
                </div>
              </div>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}
