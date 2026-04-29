'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase-client'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Brain } from 'lucide-react'
import { enqueueJobProcessing } from '@/app/actions'
import { Database } from '@/lib/database.types'
import { toast } from 'sonner'

type RawData = Database['public']['Tables']['raw_market_data']['Row']

export function RealtimeDataTable({ initialData }: { initialData: RawData[] }) {
  const [data, setData] = useState<RawData[]>(initialData)
  const supabase = createClient()

  useEffect(() => {
    const channel = supabase
      .channel('raw-data-realtime')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'raw_market_data',
        },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setData((prev) => [payload.new as RawData, ...prev])
          } else if (payload.eventType === 'DELETE') {
            setData((prev) => prev.filter((item) => item.id !== payload.old.id))
          } else if (payload.eventType === 'UPDATE') {
            setData((prev) => prev.map((item) => item.id === payload.new.id ? payload.new as RawData : item))
          }
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [supabase])

  return (
    <Table>
      <TableHeader>
        <TableRow className="border-white/5 hover:bg-transparent">
          <TableHead className="text-neutral-400">Date</TableHead>
          <TableHead className="text-neutral-400">Title</TableHead>
          <TableHead className="text-neutral-400">Source</TableHead>
          <TableHead className="text-neutral-400 text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.length === 0 ? (
          <TableRow>
            <TableCell colSpan={4} className="text-center py-10 text-neutral-500">
              No data found. Add your first entry.
            </TableCell>
          </TableRow>
        ) : (
          data.map((item) => (
            <TableRow key={item.id} className="border-white/5 hover:bg-white/5">
              <TableCell className="text-xs text-neutral-500">
                {new Date(item.created_at).toLocaleDateString()}
              </TableCell>
              <TableCell className="font-medium">{item.job_title}</TableCell>
              <TableCell className="text-neutral-400">{item.source}</TableCell>
              <TableCell className="text-right">
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="h-8 border-white/10 hover:bg-indigo-500/10 hover:text-indigo-400"
                  onClick={async () => {
                    const loadingToast = toast.loading('Enqueueing job...')
                    try {
                      const res = await enqueueJobProcessing(item.id, item.raw_description)
                      if (res.success) {
                        toast.success(res.message || 'Job queued!', { id: loadingToast })
                      } else {
                        toast.error(res.error || 'Failed to queue job', { id: loadingToast })
                      }
                    } catch (error) {
                      toast.error('An error occurred', { id: loadingToast })
                    }
                  }}
                >
                  <Brain className="w-3.5 h-3.5 mr-1.5" />
                  Process (Queue)
                </Button>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  )
}
