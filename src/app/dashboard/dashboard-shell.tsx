'use client'

import Link from 'next/link'
import { LayoutDashboard, BarChart3, Settings, LogOut, Sparkles } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePathname } from 'next/navigation'
import { signOut } from '@/app/auth-actions'
import { User } from '@supabase/supabase-js'

export function DashboardShell({
  children,
  user
}: {
  children: React.ReactNode
  user: User | null
}) {
  const pathname = usePathname()

  const handleSignOut = async () => {
    await signOut()
  }

  const firstName = user?.user_metadata?.first_name || 'User'
  const initials = firstName.substring(0, 2).toUpperCase()

  return (
    <div className="flex min-h-screen text-white relative">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 bg-black/40 backdrop-blur-3xl flex flex-col z-10">
        <div className="p-8">
          <Link href="/" className="text-2xl font-bold tracking-tight bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            SkillSight
          </Link>
        </div>
        
        <nav className="flex-1 px-4 space-y-2 mt-4">
          <NavItem 
            href="/dashboard" 
            icon={<LayoutDashboard className="w-4 h-4" />} 
            label="Dashboard" 
            active={pathname === '/dashboard'} 
          />
          <NavItem 
            href="/dashboard/analytics" 
            icon={<BarChart3 className="w-4 h-4" />} 
            label="Analytics" 
            active={pathname === '/dashboard/analytics'} 
          />
          <NavItem 
            href="/dashboard/ai-insights" 
            icon={<Sparkles className="w-4 h-4" />} 
            label="AI Insights" 
            active={pathname === '/dashboard/ai-insights'} 
          />
        </nav>

        <div className="p-4 mt-auto border-t border-white/5 space-y-1">
          <Link href="/dashboard/settings" className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-white/5 transition-all group text-neutral-400 hover:text-white">
            <Settings className="w-4 h-4 transition-transform group-hover:rotate-45" />
            Settings
          </Link>
          <button onClick={handleSignOut} className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-red-500/10 transition-all group text-neutral-400 hover:text-red-400">
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-10 bg-black/20 backdrop-blur-md z-10">
          <div className="flex flex-col">
            <h2 className="text-xs font-semibold text-indigo-400 uppercase tracking-[0.2em] mb-1">
              {pathname === '/dashboard' ? 'Overview' : pathname.includes('analytics') ? 'Insights' : pathname.includes('settings') ? 'Configuration' : 'AI Assistant'}
            </h2>
            <h1 className="text-lg font-medium text-white/90 capitalize">
               {pathname.split('/').pop()?.replace('-', ' ') || 'Dashboard'}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end mr-2">
              <span className="text-sm font-medium text-white">{firstName}</span>
              <span className="text-xs text-neutral-500">{user?.email}</span>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 border border-white/20 shadow-lg shadow-indigo-500/10 flex items-center justify-center font-bold text-sm">
              {initials}
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="p-10"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  )
}

function NavItem({ href, icon, label, active }: { href: string, icon: React.ReactNode, label: string, active: boolean }) {
  return (
    <Link href={href}>
      <motion.div 
        whileHover={{ x: 4 }}
        className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all group relative ${
          active 
            ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' 
            : 'text-neutral-400 hover:bg-white/5 hover:text-white'
        }`}
      >
        {icon}
        {label}
        {active && (
          <motion.div 
            layoutId="nav-active"
            className="absolute left-0 w-1 h-6 bg-white rounded-full ml-1"
          />
        )}
      </motion.div>
    </Link>
  )
}
