/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Heart, Landmark, ShoppingBag, ShieldAlert, ArrowRight, Sparkles } from 'lucide-react';
import { TodayStats } from '../types';

interface LandingHeroProps {
  stats: TodayStats;
  emergencyActive: boolean;
  onNavigate: (view: string) => void;
  onToggleEmergency: () => void;
}

export default function LandingHero({ stats, emergencyActive, onNavigate, onToggleEmergency }: LandingHeroProps) {
  // Animate text character by character
  const headline = 'ResQMeal – Saving Food, Feeding Lives';
  const headingWords = headline.split(' ');

  const letterContainerVars = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.2 },
    },
  };

  const wordVars = {
    hidden: { opacity: 0, filter: 'blur(10px)', y: 15 },
    visible: {
      opacity: 1,
      filter: 'blur(0px)',
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  // Simulated moving background food elements (illustrations / vector hints)
  const particles = [
    { label: '🍕', top: '15%', left: '8%', delay: 0 },
    { label: '🍞', top: '65%', left: '12%', delay: 2 },
    { label: '🍎', top: '25%', right: '10%', delay: 1 },
    { label: '🥦', top: '75%', right: '15%', delay: 3 },
    { label: '🍛', top: '48%', left: '80%', delay: 1.5 },
  ];

  return (
    <div id="landing-hero-container" className="relative min-h-screen flex flex-col items-center justify-center pt-24 px-4 overflow-hidden">
      
      {/* Floating high-fidelity particles */}
      {particles.map((p, idx) => (
        <motion.div
          key={idx}
          className="absolute text-2xl md:text-3xl opacity-45 pointer-events-none select-none z-10"
          style={{ top: p.top, left: p.left, right: p.right }}
          animate={{
            y: [0, -15, 15, 0],
            rotate: [0, 10, -10, 0],
            scale: [1, 1.1, 0.9, 1]
          }}
          transition={{
            duration: 6 + idx * 2,
            repeat: Infinity,
            delay: p.delay,
            ease: 'easeInOut'
          }}
        >
          {p.label}
        </motion.div>
      ))}

      {/* Emergency Global Banner */}
      {emergencyActive && (
        <motion.div
          id="critical-emergency-banner"
          className="w-full max-w-4xl bg-red-500/15 border border-red-500/30 rounded-xl px-5 py-3 mb-8 flex items-center justify-between shadow-[0_0_20px_rgba(239,68,68,0.15)] backdrop-blur-md z-20"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-3">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            <ShieldAlert className="w-5 h-5 text-red-400 animate-pulse" />
            <p className="text-xs md:text-sm font-medium text-red-200 tracking-wide">
              CRITICAL EMERGENCY ACTIVE: Rapid Disaster Food Allocation Protocol engaged globally.
            </p>
          </div>
          <button
            onClick={() => onNavigate('emergencies')}
            className="text-[11px] font-bold tracking-wider uppercase bg-red-500/25 hover:bg-red-500/40 text-red-200 px-3 py-1.5 rounded-md border border-red-500/40 transition-all cursor-pointer"
          >
            Monitor Area
          </button>
        </motion.div>
      )}

      {/* Container Scroll and Parallax Header */}
      <div className="w-full max-w-5xl text-center z-20 flex flex-col items-center">
        {/* Cinematic visual badge */}
        <motion.div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 text-cyan-400 text-[11px] font-semibold uppercase tracking-wider mb-6 border border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.1)]"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Sparkles className="w-3.5 h-3.5 animate-spin" />
          <span>Intelligent Distribution Network</span>
        </motion.div>

        {/* Letter reveal heading */}
        <motion.h1
          id="hero-header-title"
          className="text-4xl md:text-6xl lg:text-7xl font-bold font-sans text-white tracking-tight leading-[1.1] mb-6 select-none"
          variants={letterContainerVars}
          initial="hidden"
          animate="visible"
        >
          {headingWords.map((word, wordIdx) => (
            <motion.span
              key={wordIdx}
              className="inline-block mr-3 bg-gradient-to-r from-white via-slate-150 to-slate-400 bg-clip-text text-transparent hover:text-cyan-400 transition-colors duration-300"
              variants={wordVars}
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        {/* Blurred sweep subheadline */}
        <motion.p
          id="hero-header-subtitle"
          className="text-base md:text-xl text-slate-300 max-w-2xl font-light tracking-wide leading-relaxed mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          Using intelligent graph algorithms, real-time traffic indexes, and greedy expiry logic to eliminate hot-spot wastage and deliver surplus meals to humanitarian centers.
        </motion.p>

        {/* Primary Call to Actions */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 mb-20 w-full sm:w-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <button
            onClick={() => onNavigate('donations')}
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 shadow-xl shadow-cyan-500/10 hover:shadow-cyan-500/20 text-slate-900 font-semibold px-8 py-4 rounded-xl transition-all cursor-pointer group"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>Donate Food surplus</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => onNavigate('map')}
            className="flex items-center justify-center gap-2 glass-panel border-white/10 hover:border-cyan-500/40 hover:bg-white/5 shadow-2xl text-white px-8 py-4 rounded-xl transition-all cursor-pointer"
          >
            <Landmark className="w-5 h-5 text-cyan-400 animate-pulse" />
            <span>Explore Live Crisis Map</span>
          </button>
        </motion.div>

        {/* Dynamic Glowing SaaS Live Counters */}
        <motion.div
          id="live-stat-counter-panel"
          className="w-full grid grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6 glass p-6 md:p-8 rounded-3xl relative shadow-3xl"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          {/* Neon absolute glows */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

          {/* Stat Item 1 */}
          <div className="text-center p-3 relative group" id="stat-meals">
            <Heart className="w-5 h-5 mx-auto mb-3 text-cyan-400 group-hover:animate-bounce" />
            <div className="text-2xl md:text-4xl font-extrabold font-mono tracking-tighter text-white drop-shadow-[0_0_8px_rgba(0,242,255,0.3)] whitespace-nowrap">
              {stats.mealsSavedToday.toLocaleString()}
            </div>
            <div className="text-[9px] md:text-[11px] uppercase tracking-wider text-slate-400 font-semibold mt-1 whitespace-nowrap">
              Meals Rescued Today
            </div>
          </div>

          {/* Stat Item 2 */}
          <div className="text-center p-3 relative group" id="stat-weight">
            <Heart className="w-5 h-5 mx-auto mb-3 text-emerald-400 group-hover:scale-110 transition-transform" />
            <div className="text-2xl md:text-4xl font-extrabold font-mono tracking-tighter text-white drop-shadow-[0_0_8px_rgba(16,185,129,0.3)] whitespace-nowrap">
              {stats.kgFoodRescued.toLocaleString()} kg
            </div>
            <div className="text-[9px] md:text-[11px] uppercase tracking-wider text-slate-400 font-semibold mt-1 whitespace-nowrap">
              Surplus Weight Saved
            </div>
          </div>

          {/* Stat Item 3 */}
          <div className="text-center p-3 relative" id="stat-ngos">
            <Heart className="w-5 h-5 mx-auto mb-3 text-orange-400" />
            <div className="text-2xl md:text-4xl font-extrabold font-mono tracking-tighter text-white drop-shadow-[0_0_8px_rgba(249,115,22,0.3)] whitespace-nowrap">
              {stats.ngosServed}
            </div>
            <div className="text-[9px] md:text-[11px] uppercase tracking-wider text-slate-400 font-semibold mt-1 whitespace-nowrap">
              NGO Shelters Connected
            </div>
          </div>

          {/* Stat Item 4 */}
          <div className="text-center p-3 relative" id="stat-lives">
            <Heart className="w-5 h-5 mx-auto mb-3 text-pink-400" />
            <div className="text-2xl md:text-4xl font-extrabold font-mono tracking-tighter text-white drop-shadow-[0_0_8px_rgba(244,63,94,0.3)] whitespace-nowrap">
              {stats.livesImpacted.toLocaleString()}
            </div>
            <div className="text-[9px] md:text-[11px] uppercase tracking-wider text-slate-400 font-semibold mt-1 whitespace-nowrap">
              Human Lives Supported
            </div>
          </div>

          {/* Stat Item 5 - carbon saving */}
          <div className="text-center p-3 relative" id="stat-co2">
            <Heart className="w-5 h-5 mx-auto mb-3 text-purple-400" />
            <div className="text-2xl md:text-4xl font-extrabold font-mono tracking-tighter text-white drop-shadow-[0_0_8px_rgba(192,132,252,0.3)] whitespace-nowrap">
              {stats.co2OffsetKg.toLocaleString()}
            </div>
            <div className="text-[9px] md:text-[11px] uppercase tracking-wider text-slate-400 font-semibold mt-1 whitespace-nowrap">
              Kg CO₂ Emission Prevented
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
