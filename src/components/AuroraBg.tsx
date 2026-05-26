/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

export default function AuroraBg() {
  return (
    <div id="aurora-root" className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Primary animated sky aurora gradient texture */}
      <div id="aurora-sky" className="absolute inset-0 bg-[#050608] transition-all duration-700" />

      {/* Moving blurred ambient energy blobs to mimic Aurora Borealis */}
      <motion.div
        id="blob-cyan"
        className="absolute w-[500px] h-[500px] rounded-full bg-[#00f2ff]/15 blur-[130px] top-[-10%] left-[10%]"
        animate={{
          x: [0, 40, -30, 0],
          y: [0, -60, 40, 0],
          scale: [1, 1.15, 0.9, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        id="blob-emerald"
        className="absolute w-[600px] h-[600px] rounded-full bg-[#10b981]/12 blur-[150px] bottom-[-20%] right-[10%]"
        animate={{
          x: [0, -80, 50, 0],
          y: [0, 60, -40, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        id="blob-orange"
        className="absolute w-[400px] h-[400px] rounded-full bg-[#f97316]/0.08 blur-[120px] top-[40%] right-[20%]"
        animate={{
          x: [0, 60, -60, 0],
          y: [0, 80, -80, 0],
          scale: [1, 1.2, 0.85, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Vector cyber grid overlay (Ethereal shadow & geometric matrix depth) */}
      <div
        id="cyber-grid"
        className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-70"
      />

      {/* Noise grain texture layer */}
      <div
        id="noise-texture"
        className="absolute inset-0 opacity-[0.02] pointer-events-none mix-blend-overlay bg-[url('data:image/svg+xml;utf8,<svg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22><filter id=%22noise%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/></filter><rect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/></svg>')]"
      />

      {/* Subtle bottom shadow overlay to anchor content */}
      <div id="bottom-gradient" className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#050608] to-transparent" />
    </div>
  );
}
