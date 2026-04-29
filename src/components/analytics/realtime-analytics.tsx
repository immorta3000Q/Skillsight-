'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase-client'
import { AnalyticsCharts } from './charts'
import { Database } from '@/lib/database.types'

type Trend = Database['public']['Tables']['extracted_trends']['Row']

export function RealtimeAnalytics({ initialData }: { initialData: Trend[] }) {
  const [trends, setTrends] = useState<Trend[]>(initialData)
  const supabase = createClient()

  useEffect(() => {
    const channel = supabase
      .channel('trends-realtime')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'extracted_trends',
        },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setTrends((prev) => [...prev, payload.new as Trend])
          } else if (payload.eventType === 'DELETE') {
            setTrends((prev) => prev.filter((item) => item.id !== payload.old.id))
          } else if (payload.eventType === 'UPDATE') {
            setTrends((prev) => prev.map((item) => item.id === payload.new.id ? payload.new as Trend : item))
          }
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [supabase])

  // Aggregate data for Bar Chart (Top 10 skills)
  const skillCounts: Record<string, number> = {}
  trends.forEach((t) => {
    if (t.skill_name) {
      skillCounts[t.skill_name] = (skillCounts[t.skill_name] || 0) + 1
    }
  })

  const skillData = Object.entries(skillCounts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 10)

  // Aggregate data for Donut Chart (Categories)
  const categoryCounts: Record<string, number> = {
    Frontend: 0,
    Backend: 0,
    DevOps: 0,
    Design: 0,
  }
  
  trends.forEach((t) => {
    if (t.category && categoryCounts[t.category] !== undefined) {
      categoryCounts[t.category]++
    }
  })

  const categoryData = Object.entries(categoryCounts).map(([name, value]) => ({
    name,
    value,
    color: name === 'Frontend' ? '#6366f1' : name === 'Backend' ? '#06b6d4' : name === 'DevOps' ? '#8b5cf6' : '#ec4899'
  }))

  return <AnalyticsCharts skillData={skillData} categoryData={categoryData} />
}
