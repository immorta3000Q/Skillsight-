'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { LayoutDashboard, BarChart3, Sparkles, Settings, Plus, MousePointer2 } from 'lucide-react'

export function DashboardPreviewMockup() {
  return (
    <div className="w-full h-full bg-neutral-950/50 backdrop-blur-3xl flex overflow-hidden font-sans selection:bg-indigo-500/30 text-white/90">
      {/* Mini Sidebar */}
      <div className="w-48 border-r border-white/5 bg-black/40 p-6 flex flex-col gap-8">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500" />
          <div className="font-bold text-sm tracking-tight text-white">SkillSight</div>
        </div>
        
        <nav className="space-y-2">
          <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-indigo-600 text-white text-[11px] font-medium shadow-lg shadow-indigo-500/20">
            <LayoutDashboard className="w-3.5 h-3.5" />
            Dashboard
          </div>
          <div className="flex items-center gap-3 px-3 py-2 rounded-xl text-neutral-500 text-[11px] font-medium hover:bg-white/5 transition-colors">
            <BarChart3 className="w-3.5 h-3.5" />
            Analytics
          </div>
          <div className="flex items-center gap-3 px-3 py-2 rounded-xl text-neutral-500 text-[11px] font-medium hover:bg-white/5 transition-colors">
            <Sparkles className="w-3.5 h-3.5" />
            AI Insights
          </div>
        </nav>

        <div className="mt-auto pt-4 border-t border-white/5">
          <div className="flex items-center gap-3 px-3 py-2 rounded-xl text-neutral-500 text-[11px] font-medium hover:bg-white/5 transition-colors">
            <Settings className="w-3.5 h-3.5" />
            Settings
          </div>
        </div>
      </div>

      {/* Mini Main Content */}
      <div className="flex-1 flex flex-col bg-black/20">
        <header className="h-14 border-b border-white/5 px-8 flex items-center justify-between">
          <div className="flex flex-col gap-0.5">
            <div className="text-[9px] uppercase tracking-[0.2em] font-bold text-indigo-400">Overview</div>
            <div className="text-xs font-semibold text-white/80">Market Data</div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-full bg-white/5 border border-white/10" />
            <div className="h-2 w-16 bg-white/10 rounded-full" />
          </div>
        </header>

        <main className="p-8 space-y-6">
          <div className="grid grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -2, backgroundColor: 'rgba(255,255,255,0.08)' }}
                className="p-4 rounded-2xl bg-white/5 border border-white/5 flex flex-col gap-2 transition-colors"
              >
                <div className="h-2 w-12 bg-white/10 rounded-full" />
                <div className="text-lg font-bold text-white/90">{i === 1 ? '1,284' : i === 2 ? '84%' : '12.4k'}</div>
                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: i === 1 ? '70%' : i === 2 ? '84%' : '45%' }}
                    transition={{ delay: 1, duration: 1.5 }}
                    className="h-full bg-indigo-500" 
                  />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-5 gap-4">
            <div className="col-span-3 p-6 rounded-3xl bg-indigo-600/5 border border-indigo-500/10 flex flex-col gap-4 relative overflow-hidden group/card">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="flex justify-between items-center relative z-10">
                <div className="text-xs font-bold text-white/80">Top Technical Skills</div>
                <div className="text-[10px] text-indigo-400">Last 30 Days</div>
              </div>
              <div className="flex-1 flex items-end gap-2 pt-4 relative z-10">
                {[40, 80, 55, 95, 70, 45, 85, 60].map((h, i) => (
                  <motion.div 
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: 0.5 + i * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="flex-1 bg-gradient-to-t from-indigo-600/20 to-indigo-500 rounded-t-lg group-hover/card:to-indigo-400 transition-colors"
                  />
                ))}
              </div>
            </div>

            <div className="col-span-2 p-6 rounded-3xl bg-white/5 border border-white/5 flex flex-col items-center justify-center gap-4 relative overflow-hidden group/chart">
              <div className="text-xs font-bold text-white/80 self-start mb-2">Category Split</div>
              <div className="relative w-28 h-28 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90">
                  <circle cx="56" cy="56" r="50" fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                  <motion.circle 
                    cx="56" cy="56" r="50" 
                    fill="transparent" 
                    stroke="#6366f1" 
                    strokeWidth="8" 
                    strokeDasharray={314}
                    initial={{ strokeDashoffset: 314 }}
                    animate={{ strokeDashoffset: 314 * (1 - 0.74) }}
                    transition={{ delay: 1, duration: 2, ease: "circOut" }}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <div className="text-lg font-bold text-white">74%</div>
                  <div className="text-[8px] uppercase tracking-wider text-neutral-500">Frontend</div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between group/action cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
                <Plus className="w-4 h-4" />
              </div>
              <div className="text-xs font-medium text-white/60 group-hover/action:text-white transition-colors">Quick Add Market Entry...</div>
            </div>
            <MousePointer2 className="w-4 h-4 text-indigo-500/0 group-hover/action:text-indigo-500/50 transition-all group-hover/action:translate-x-1" />
          </div>
        </main>
      </div>
    </div>
  )
}
