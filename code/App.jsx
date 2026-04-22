import React, { useState } from 'react';
import { Activity, Users, Heart, Zap, Smile, Info, Music, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

function App() {
  const [mood, setMood] = useState({ sentiment: 0.85, emotion: "Excitement", density: "840 people" });

  return (
    <div className="min-h-screen bg-[#050505] text-slate-300 p-8 font-sans overflow-hidden">
      {/* Dynamic Background Glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[120px]"></div>

      <header className="flex justify-between items-center mb-16 max-w-6xl mx-auto w-full relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-600/30">
            <Activity className="text-white" size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white tracking-tighter">VIBE<span className="text-purple-500">CHECK</span></h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Crowd Mood Analysis</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 px-5 py-2.5 bg-white/5 rounded-full border border-white/10 text-[10px] font-bold uppercase tracking-widest">
            <Music size={14} className="text-purple-400" /> Main Stage Live
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
        <div className="lg:col-span-2 glass-card p-10 border-purple-500/10 min-h-[400px] flex flex-col">
          <div className="flex justify-between items-center mb-12">
            <h3 className="font-bold text-lg text-white">Sentiment Trajectory</h3>
            <div className="flex gap-4 text-[10px] font-bold text-slate-500 uppercase">
              <span className="flex items-center gap-1"><div className="w-2 h-2 bg-purple-500 rounded-full"></div> Positivity</span>
              <span className="flex items-center gap-1"><div className="w-2 h-2 bg-blue-500 rounded-full"></div> Engagement</span>
            </div>
          </div>
          <div className="flex-1 flex items-end gap-3 px-2">
            {Array.from({ length: 24 }).map((_, i) => (
              <motion.div 
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${40 + Math.random() * 50}%` }}
                className="flex-1 bg-gradient-to-t from-purple-900/40 to-purple-500/80 rounded-t-lg"
              ></motion.div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="glass-card p-8 bg-purple-500/5 border-purple-500/20 text-center">
            <div className="flex justify-center mb-4">
              <Smile className="text-purple-400" size={48} />
            </div>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Dominant Vibe</span>
            <div className="text-3xl font-black text-white mt-1 uppercase">{mood.emotion}</div>
            <div className="mt-4 h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div initial={{ width: 0 }} animate={{ width: '85%' }} className="h-full bg-purple-500"></motion.div>
            </div>
          </div>

          <div className="glass-card p-8 bg-white/1 border-white/5 flex-1">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">Metrics</h3>
            <div className="space-y-6">
              {[
                { label: 'Crowd Density', value: mood.density, icon: <Users /> },
                { label: 'Engagement', value: '92%', icon: <Zap /> },
                { label: 'Safety Level', value: 'Nominal', icon: <Shield /> },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-slate-500">
                    {item.icon} <span className="text-[10px] font-bold uppercase">{item.label}</span>
                  </div>
                  <span className="text-sm font-bold text-white">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="mt-12 text-center text-[8px] font-bold text-slate-800 uppercase tracking-[0.4em]">
        VibeCheck Analytics • Vitarn Social Suite • 2026
      </footer>
    </div>
  );
}

export default App;
