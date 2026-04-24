/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import MusicControls from './components/MusicControls';
import { motion } from 'motion/react';
import { MusicProvider } from './lib/MusicContext';

export default function App() {
  return (
    <MusicProvider>
      <div className="min-h-screen bg-cyber-dark text-slate-100 font-sans overflow-hidden flex flex-col p-6 selection:bg-cyan-500 selection:text-black">
        {/* Header Section */}
        <header className="flex justify-between items-end mb-8 border-b border-cyan-900/30 pb-4 relative z-20">
          <div>
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500"
            >
              NEON SYNTH-STRIKE
            </motion.h1>
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-500/70 font-semibold font-mono">Audio-Visual Synesthetic Core</p>
          </div>
          
          <div className="flex gap-12">
            <div className="text-right">
              <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1 font-mono">Current Session</p>
              <p className="text-3xl font-mono text-fuchsia-400 leading-none tracking-tighter">ACTIVE</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1 font-mono">System Status</p>
              <p className="text-3xl font-mono text-cyan-400 leading-none tracking-tighter">OPTIMAL</p>
            </div>
          </div>
        </header>

        {/* Main Content Layout */}
        <div className="flex-1 grid grid-cols-12 gap-8 relative z-20 overflow-hidden">
          
          {/* Left Column: Playlist/Context */}
          <aside className="col-span-12 lg:col-span-3 flex flex-col gap-6 overflow-hidden">
            <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5 flex-1 flex flex-col overflow-hidden">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 flex items-center">
                <span className="w-2 h-2 bg-cyan-500 rounded-full mr-2 shadow-[0_0_8px_#06b6d4] animate-pulse"></span>
                Neural Audio Queue
              </h2>
              <div className="flex-1 overflow-y-auto custom-scrollbar">
                <MusicPlayer variant="playlist" />
              </div>
            </div>
            
            <div className="bg-fuchsia-950/20 border border-fuchsia-500/20 rounded-2xl p-4">
              <p className="text-[10px] text-fuchsia-400/60 uppercase font-bold mb-2 tracking-tighter italic font-mono">Visualizer Active</p>
              <div className="flex items-end gap-[2px] h-12">
                {[...Array(12)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ height: [10, Math.random() * 48, 10] }}
                    transition={{ repeat: Infinity, duration: 0.4 + i * 0.05 }}
                    className="flex-1 bg-fuchsia-500/80 shadow-[0_0_10px_rgba(217,70,239,0.3)]"
                  />
                ))}
              </div>
            </div>
          </aside>

          {/* Center Column: Game Board */}
          <main className="col-span-12 lg:col-span-6 flex items-center justify-center">
            <div className="relative w-full aspect-square max-w-[500px] bg-[#0a0a0a] border-4 border-slate-900 rounded-lg shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden">
              <div className="absolute inset-0 opacity-10 bg-synth-grid"></div>
              <SnakeGame />
            </div>
          </main>

          {/* Right Column: Stats/Leaderboard */}
          <aside className="col-span-12 lg:col-span-3 flex flex-col gap-6">
            <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 font-mono">Global Leaderboard</h2>
              <div className="space-y-4 font-mono text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 italic">01.</span>
                  <span className="text-cyan-400">USER_808</span>
                  <span className="text-slate-300">44.2K</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 italic">02.</span>
                  <span className="text-slate-300">SNAKE_EYES</span>
                  <span className="text-slate-300">38.1K</span>
                </div>
                <div className="flex justify-between items-center border-t border-slate-800 pt-3 opacity-50">
                  <span className="text-slate-500 italic">...</span>
                  <span className="text-fuchsia-400">YOU</span>
                  <span className="text-slate-500">INIT</span>
                </div>
              </div>
            </div>

            <div className="flex-1 flex flex-col justify-center items-center border-2 border-dashed border-slate-800 rounded-2xl p-8 opacity-40">
              <p className="text-[10px] text-center uppercase tracking-tighter text-slate-400">Pause game for neural re-calibration</p>
              <p className="text-[9px] mt-2 font-mono text-cyan-500/50">SYS_ERR: 0x0000</p>
            </div>
          </aside>
        </div>

        {/* Player Controls Footer */}
        <MusicControls />

        {/* Decorative Background Elements */}
        <div className="fixed top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
        <div className="fixed bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-fuchsia-500/20 to-transparent" />
      </div>
    </MusicProvider>
  );
}
