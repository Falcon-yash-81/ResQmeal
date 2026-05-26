/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, UploadCloud, FileSpreadsheet, PlusCircle, AlertTriangle, ShieldCheck, MapPin, Layers } from 'lucide-react';
import { FoodDonation } from '../types';

interface RestDashboardProps {
  donations: FoodDonation[];
  onAddDonation: (newDonation: any) => void;
  restaurantId: string;
}

export default function RestDashboard({ donations, onAddDonation, restaurantId }: RestDashboardProps) {
  // Input fields state
  const [formValues, setFormValues] = useState({
    foodName: '',
    quantity: '',
    weightKg: '',
    expiryHours: '4',
    foodCategory: 'cooked',
    packagingStatus: 'contained',
    prepTime: 'Prepared 1 hour ago',
    location: '100 Feet Rd, Indiranagar, Bengaluru'
  });

  // Drag and drop state indicators
  const [dragActive, setDragActive] = useState(false);
  const [uploadPercent, setUploadPercent] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [errors, setErrors] = useState<string[]>([]);
  const [successMsg, setSuccessMsg] = useState('');

  const myDonations = donations.filter(d => d.restaurantId === restaurantId);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const startFakeUpload = (filename: string) => {
    setIsUploading(true);
    setUploadPercent(0);
    setUploadedFileName(filename);
    const interval = setInterval(() => {
      setUploadPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          return 100;
        }
        return prev + 25;
      });
    }, 200);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      startFakeUpload(e.dataTransfer.files[0].name);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      startFakeUpload(e.target.files[0].name);
    }
  };

  const optSteps = [
    {
      title: 'Analyzing City Demand...',
      desc: 'Querying 8 administrative shelter nodes in Bengaluru for real-time hunger and deficit requirements...',
      short: 'Analyze'
    },
    {
      title: 'Optimizing Portions Distribution...',
      desc: `Apportioning surplus portions based on individual shelter deficit sizes to prevent local over-allocation or mismatch...`,
      short: 'Distribute'
    },
    {
      title: 'Matching Nearby NGOs...',
      desc: 'Establishing high-urgency pairing matrices based on distance, capacity, food category constraints, and current shortage...',
      short: 'Match'
    },
    {
      title: 'Calculating Route Optimization (Dijkstra)...',
      desc: 'Finding shortest paths through active Trinity Circle and Halasuru junctions to minimize vehicle ETA and delays...',
      short: 'Route'
    },
    {
      title: 'Dispatches Authorized!',
      desc: 'Auto-allocation is successful. Multiple live couriers are dispatched on the Bengaluru transit grid.',
      short: 'Dispatched'
    }
  ];

  // New States for automatic optimization flow:
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optStep, setOptStep] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: string[] = [];
    
    // Simulate parsing the uploaded CSV by auto-filling empty fields
    const finalValues = { ...formValues };
    if (uploadedFileName) {
      if (!finalValues.foodName) finalValues.foodName = `Bulk Intake: ${uploadedFileName}`;
      if (!finalValues.quantity) finalValues.quantity = '150';
      if (!finalValues.weightKg) finalValues.weightKg = '45.0';
    }

    if (!finalValues.foodName) errs.push('Food name description is required.');
    if (!finalValues.quantity || Number(finalValues.quantity) <= 0) errs.push('Quantity portions must be greater than zero.');
    if (!finalValues.weightKg || Number(finalValues.weightKg) <= 0) errs.push('Surplus weight metric (kg) is raw mandatory.');

    if (errs.length > 0) {
      setErrors(errs);
      return;
    }

    setErrors([]);
    setIsOptimizing(true);
    setOptStep(0);

    let currentStep = 0;
    const progressInterval = setInterval(() => {
      currentStep += 1;
      if (currentStep < 5) {
        setOptStep(currentStep);
      } else {
        clearInterval(progressInterval);
        onAddDonation(finalValues);
        
        setIsOptimizing(false);
        setSuccessMsg('Surplus food optimized and registered! Courier dispatches trace shortest spatial route.');
        setTimeout(() => setSuccessMsg(''), 5000);

        // Reset form fields
        setFormValues({
          foodName: '',
          quantity: '',
          weightKg: '',
          expiryHours: '4',
          foodCategory: 'cooked',
          packagingStatus: 'contained',
          prepTime: 'Prepared 1 hour ago',
          location: '100 Feet Rd, Indiranagar, Bengaluru'
        });
        setUploadedFileName('');
        setUploadPercent(0);
      }
    }, 900);
  };

  return (
    <div id="rest-container" className="w-full max-w-6xl mx-auto py-8 px-4 text-left relative z-10">
      
      {/* Page Title Header */}
      <div className="mb-8" id="rest-header">
        <div className="flex items-center gap-1.5 mb-1.5 text-cyan-400 text-xs font-mono uppercase tracking-wider">
          <Layers className="w-4 h-4 animate-pulse" />
          <span>Surplus Dispatch Center</span>
        </div>
        <h2 className="text-3xl font-extrabold text-white tracking-tight leading-none">
          Restaurant Partner Console
        </h2>
        <p className="text-slate-400 text-xs md:text-sm mt-1 max-w-xl">
          Instantly upload extra food portions, track real-time expiration metrics, and trace matched NGO pickup details.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="rest-grid">
        
        {/* Upload System Form (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="glass-panel p-5 rounded-3xl border-white/5 relative">
            <h3 className="text-md font-bold text-slate-100 flex items-center gap-2 mb-4">
              <PlusCircle className="text-cyan-400 w-4.5 h-4.5" />
              <span>Smart Direct Food Register Form</span>
            </h3>

            <AnimatePresence>
              {isOptimizing && (
                <motion.div
                  className="absolute inset-0 bg-[#050608]/98 backdrop-blur-md rounded-3xl p-6 flex flex-col justify-center items-center text-center z-50 text-white border border-white/5"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  id="optimizing-hud-overlay"
                >
                  <div className="w-20 h-20 rounded-full border-4 border-cyan-500/20 border-t-cyan-400 animate-spin flex items-center justify-center mb-6 relative" id="opt-spinner">
                    <div className="absolute inset-0.5 rounded-full border-2 border-emerald-500/10 border-b-emerald-400 animate-spin duration-700" />
                    <span className="text-xl">⚡</span>
                  </div>

                  <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-cyan-400 animate-pulse bg-cyan-500/10 px-2.5 py-1 rounded-full border border-cyan-500/20 mb-4" id="autonomous-badge">
                    ResQMeal ADA Autonomous Operations Active
                  </span>

                  <h3 className="text-lg font-extrabold text-white mb-2" id="step-title">
                    {optSteps[optStep].title}
                  </h3>
                  <p className="text-slate-400 text-xs max-w-sm h-12 leading-relaxed" id="step-desc">
                    {optSteps[optStep].desc}
                  </p>

                  <div className="w-full max-w-xs bg-white/10 h-1.5 rounded-full overflow-hidden mt-6 mb-4" id="progress-container">
                    <div
                      id="opt-loading-bar"
                      className="bg-gradient-to-r from-cyan-400 to-emerald-400 h-full transition-all duration-500"
                      style={{ width: `${(optStep + 1) * 20}%` }}
                    />
                  </div>

                  {/* Progressive Stepper Checkmarks */}
                  <div className="flex flex-wrap gap-2.5 mt-2 justify-center text-[9px] font-mono font-bold tracking-tight" id="stepper-checks">
                    {optSteps.map((s, idx) => (
                      <div
                        key={idx}
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-colors duration-300 ${
                          idx <= optStep
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'bg-slate-900/40 text-slate-500 border border-white/5'
                        }`}
                        id={`opt-check-node-${idx}`}
                      >
                        <span>{idx < optStep ? '✓' : idx === optStep ? '⚡' : '•'}</span>
                        <span>{s.short}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {errors.length > 0 && (
                <motion.div
                  className="bg-red-500/10 border border-red-500/30 rounded-xl p-3.5 mb-4 text-xs text-red-200"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                    <div>
                      <span className="font-bold">Heuristic Validation warning:</span>
                      <ul className="list-disc pl-4 mt-1 space-y-1">
                        {errors.map((err, i) => <li key={i}>{err}</li>)}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}

              {successMsg && (
                <motion.div
                  className="bg-emerald-500/15 border border-emerald-500/3% rounded-xl p-3.5 mb-4 text-xs text-emerald-200 flex items-start gap-2.5 glow-emerald"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{successMsg}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              
              {/* Row 1: Food Name detail */}
              <div>
                <label className="text-[10px] grid-cols-2 uppercase font-bold text-slate-400 block mb-1">Portion Name / Description</label>
                <input
                  type="text"
                  placeholder="e.g. Vegetarian Fried Rice with Tofu & Peas"
                  value={formValues.foodName}
                  onChange={(e) => setFormValues({ ...formValues, foodName: e.target.value })}
                  className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400 font-semibold"
                />
              </div>

              {/* Row 2: Quantity portion and Weight */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Estimated Portions (meals count)</label>
                  <input
                    type="number"
                    placeholder="e.g. 40"
                    value={formValues.quantity}
                    onChange={(e) => setFormValues({ ...formValues, quantity: e.target.value })}
                    className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400 font-mono font-semibold"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Raw Weight Metric (kg)</label>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="e.g. 15.4"
                    value={formValues.weightKg}
                    onChange={(e) => setFormValues({ ...formValues, weightKg: e.target.value })}
                    className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400 font-mono font-semibold"
                  />
                </div>
              </div>

                <div className="col-span-full mb-2">
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-2">Time to spoil (Hours)</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {[
                      { val: '2', label: '2 hrs', sub: 'Urgent', icon: '⏳', color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/30' },
                      { val: '4', label: '4 hrs', sub: 'Standard', icon: '⏱️', color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/30' },
                      { val: '8', label: '8 hrs', sub: 'Baked', icon: '🕰️', color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/30' },
                      { val: '18', label: '18 hrs', sub: 'Stable', icon: '📅', color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/30' }
                    ].map(opt => (
                      <div
                        key={opt.val}
                        onClick={() => setFormValues({ ...formValues, expiryHours: opt.val })}
                        className={`cursor-pointer rounded-lg p-2 border transition-all text-center flex flex-col items-center justify-center gap-1 ${
                          formValues.expiryHours === opt.val
                            ? `${opt.bg} shadow-[0_0_10px_rgba(255,255,255,0.05)]`
                            : 'border-white/5 bg-slate-900/50 hover:bg-white/5'
                        }`}
                      >
                        <span className="text-lg">{opt.icon}</span>
                        <span className={`text-[11px] font-bold ${formValues.expiryHours === opt.val ? opt.color : 'text-slate-300'}`}>{opt.label}</span>
                        <span className="text-[9px] text-slate-500">{opt.sub}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="col-span-full md:col-span-2 mb-2">
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-2">Food Category</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { val: 'cooked', label: 'Cooked', icon: '🍲' },
                      { val: 'raw', label: 'Raw / Grocery', icon: '🥦' },
                      { val: 'bakery', label: 'Bakery', icon: '🥖' },
                      { val: 'packaged', label: 'Packaged', icon: '🍱' }
                    ].map(opt => (
                      <div
                        key={opt.val}
                        onClick={() => setFormValues({ ...formValues, foodCategory: opt.val })}
                        className={`cursor-pointer rounded-lg p-2 border transition-all flex items-center gap-2 ${
                          formValues.foodCategory === opt.val
                            ? 'border-cyan-500/50 bg-cyan-500/10 shadow-[0_0_10px_rgba(6,182,212,0.1)] text-cyan-400'
                            : 'border-white/5 bg-slate-900/50 hover:bg-white/5 text-slate-300'
                        }`}
                      >
                        <span className="text-base">{opt.icon}</span>
                        <span className="text-[11px] font-bold">{opt.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="col-span-full md:col-span-1 mb-2">
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-2">Packaging</label>
                  <div className="flex flex-col gap-2">
                    {[
                      { val: 'contained', label: 'Containers', icon: '🥡' },
                      { val: 'sealed', label: 'Sealed Box', icon: '📦' },
                      { val: 'loose', label: 'Loose Items', icon: '🛒' }
                    ].map(opt => (
                      <div
                        key={opt.val}
                        onClick={() => setFormValues({ ...formValues, packagingStatus: opt.val })}
                        className={`cursor-pointer rounded-lg p-1.5 px-3 border transition-all flex items-center justify-between ${
                          formValues.packagingStatus === opt.val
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

              {/* Row 4: Prep Time and Pickup Address */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Preparation details</label>
                  <input
                    type="text"
                    placeholder="e.g. Prepared 45 mins ago"
                    value={formValues.prepTime}
                    onChange={(e) => setFormValues({ ...formValues, prepTime: e.target.value })}
                    className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400 font-semibold"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Dispatch Location Address</label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="e.g. 100 Feet Rd, Indiranagar, Bengaluru"
                      value={formValues.location}
                      onChange={(e) => setFormValues({ ...formValues, location: e.target.value })}
                      className="w-full bg-slate-950 border border-white/10 rounded-lg p-2.5 pl-8 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400 font-semibold"
                    />
                    <MapPin className="absolute left-2.5 top-3 w-4 h-4 text-slate-500" />
                  </div>
                </div>
              </div>

              {/* Drag and Drop Box Mockup */}
              <div
                id="dropzone-box"
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                className={`relative border-2 border-dashed rounded-2xl p-5 mb-4 text-center cursor-pointer transition-all duration-300 ${
                  dragActive 
                    ? 'border-cyan-400 bg-cyan-500/10' 
                    : uploadedFileName 
                      ? 'border-emerald-500/50 bg-emerald-500/5' 
                      : 'border-white/15 bg-slate-950/40 hover:bg-white/5'
                }`}
              >
                <input
                  type="file"
                  id="file-upload-input"
                  multiple={false}
                  onChange={handleFileChange}
                  className="hidden"
                />
                <label htmlFor="file-upload-input" className="cursor-pointer">
                  <UploadCloud className={`w-8 h-8 mx-auto mb-2 ${uploadedFileName ? 'text-emerald-400' : 'text-slate-500'}`} />
                  <p className="text-slate-300 font-semibold text-[11px]">
                    {uploadedFileName ? `Attached: ${uploadedFileName}` : 'Drag and Drop Food Spec or Image file here'}
                  </p>
                  <p className="text-slate-500 text-[10px] mt-0.5">Supports PNG, JSON manifests up to 4MB</p>
                </label>

                {isUploading && (
                  <div className="mt-3" id="fake-progress-bar">
                    <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                      <motion.div
                        className="bg-cyan-400 h-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${uploadPercent}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-cyan-400 font-mono mt-1 block">Uploading specs: {uploadPercent}%</span>
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl font-bold bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 shadow-xl shadow-cyan-500/10 hover:shadow-cyan-500/20 text-slate-900 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Upload Food surplus to Network</span>
              </button>
            </form>
          </div>
        </div>

        {/* Existing Inventory List Panel (5 cols) */}
        <div className="lg:col-span-12 xl:col-span-5 flex flex-col gap-6">
          <div className="glass-panel p-5 rounded-3xl border-white/5 flex-1 flex flex-col">
            <h3 className="text-md font-bold text-slate-100 flex items-center gap-2 mb-4">
              <PlusCircle className="text-orange-400 w-4.5 h-4.5" />
              <span>Active Donations on Queue</span>
            </h3>

            <div className="overflow-y-auto max-h-[430px] space-y-3 flex-1 pr-1" id="active-rest-inventories">
              {myDonations.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 text-slate-500 text-center">
                  <FileSpreadsheet className="w-12 h-12 text-slate-600 mb-2" />
                  <p className="text-xs">No food portions uploaded yet from this location.</p>
                </div>
              ) : (
                myDonations.map((item) => {
                  const hrsRemaining = Math.max(0, Math.round((new Date(item.expiryTime).getTime() - Date.now()) / 3600000));
                  const isSoon = hrsRemaining < 4;

                  return (
                    <div
                      key={item.id}
                      className="p-3 bg-slate-900/40 rounded-xl border border-white/5 hover:border-cyan-500/30 flex justify-between gap-4 text-xs"
                      id={`inventory-row-${item.id}`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-bold text-white block truncate">{item.foodName}</span>
                          <span className="text-[9px] uppercase bg-slate-950 px-1 py-0.5 rounded text-slate-400">
                            {item.foodCategory}
                          </span>
                        </div>

                        <div className="flex items-center gap-3 text-[10px] text-slate-400 mt-1.5 font-mono">
                          <span>Qty: <strong>{item.quantity} Portions</strong></span>
                          <span>•</span>
                          <span>Weight: {item.weightKg} kg</span>
                        </div>
                        <p className="text-[10px] text-slate-500 mt-1 max-w-[200px] truncate">{item.location}</p>
                      </div>

                      <div className="text-right shrink-0 flex flex-col justify-between items-end">
                        <span className={`text-[10px] py-0.5 px-2 rounded-full uppercase font-bold tracking-widest ${
                          item.status === 'available'
                            ? 'bg-slate-950 text-cyan-400'
                            : item.status === 'matched'
                              ? 'bg-orange-500/10 text-orange-400'
                              : 'bg-emerald-500/10 text-emerald-400'
                        }`}>
                          {item.status}
                        </span>

                        <div className="mt-2.5 text-[10px]">
                          <span className="text-slate-500 block uppercase tracking-wider">Remaining</span>
                          <span className={`font-semibold font-mono ${isSoon ? 'text-red-400 animate-pulse' : 'text-slate-300'}`}>
                            {hrsRemaining} hrs Left
                          </span>
                        </div>
                      </div>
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
