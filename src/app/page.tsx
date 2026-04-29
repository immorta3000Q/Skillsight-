'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { DashboardPreviewMockup } from "@/components/ui/dashboard-preview";
import { DemoModal } from "@/components/ui/demo-modal";
import { useState } from "react";

export default function LandingPage() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  }

  return (
    <div className="min-h-screen selection:bg-indigo-500/30">
      <DemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-black/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-xl font-bold tracking-tight bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            SkillSight
          </div>
          <div className="flex gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" className="text-sm font-medium hover:bg-white/5">
                Sign In
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button className="text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white border-none shadow-lg shadow-indigo-500/20">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="pt-40 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div {...fadeInUp} transition={{ delay: 0.1 }}>
            <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium bg-indigo-500/10 text-indigo-400 ring-1 ring-inset ring-indigo-500/20 mb-8">
              Next-Gen Market Analytics
            </div>
          </motion.div>
          
          <motion.h1 
            {...fadeInUp}
            transition={{ delay: 0.2 }}
            className="text-6xl md:text-8xl font-extrabold tracking-tight mb-8 bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent"
          >
            Visualize the Future of <br className="hidden md:block" /> Technical Skills.
          </motion.h1>
          
          <motion.p 
            {...fadeInUp}
            transition={{ delay: 0.3 }}
            className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Harness the power of AI to extract trends from raw job market data. 
            Build your strategy with real-time demand insights.
          </motion.p>
          
          <motion.div 
            {...fadeInUp}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-24"
          >
            <Link href="/dashboard">
              <Button size="lg" className="h-14 px-10 bg-indigo-600 hover:bg-indigo-500 text-white border-none rounded-full text-lg shadow-xl shadow-indigo-500/30 transition-all hover:scale-105">
                Enter Dashboard
              </Button>
            </Link>
            <Button 
              size="lg" 
              variant="outline" 
              className="h-14 px-10 border-white/10 bg-white/5 hover:bg-white/10 rounded-full text-lg backdrop-blur-sm"
              onClick={() => setIsDemoOpen(true)}
            >
              View Demo
            </Button>
          </motion.div>

          {/* Decorative Elements */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="absolute inset-0 bg-indigo-500/20 blur-[150px] rounded-full -z-10 animate-pulse" />
            <div className="aspect-[16/9] w-full max-w-5xl mx-auto rounded-3xl border border-white/10 bg-neutral-900/40 backdrop-blur-2xl shadow-2xl overflow-hidden ring-1 ring-white/20 relative">
               <DashboardPreviewMockup />
            </div>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-6 bg-black/20 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-neutral-500 text-sm">
            © 2024 SkillSight. Built with Next.js 15.
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-neutral-500 hover:text-white transition-colors">Privacy</a>
            <a href="#" className="text-neutral-500 hover:text-white transition-colors">Terms</a>
            <a href="#" className="text-neutral-500 hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
