import { fetchRawMarketData, insertRawMarketData } from '@/app/actions'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { RealtimeDataTable } from '@/components/dashboard/realtime-table'

export default async function DashboardPage() {
  const rawData = await fetchRawMarketData() || []

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white/90">Market Data</h1>
        <p className="text-neutral-400">Manage and process raw job market descriptions.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Input Form */}
        <Card className="lg:col-span-1 border-white/5 bg-black/40 backdrop-blur-xl">
          <CardHeader>
            <CardTitle>Add Job Data</CardTitle>
            <CardDescription>Insert a new job description for analysis.</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={insertRawMarketData} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-400">Source</label>
                <Input name="source" placeholder="LinkedIn, Indeed, etc." className="bg-white/5 border-white/10" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-400">Job Title</label>
                <Input name="job_title" placeholder="Senior Frontend Engineer" className="bg-white/5 border-white/10" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-400">Raw Description</label>
                <textarea 
                  name="raw_description" 
                  className="w-full min-h-[150px] rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm ring-offset-background placeholder:text-neutral-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-all"
                  placeholder="Paste the job description here..."
                  required
                />
              </div>
              <Button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-500/20 rounded-xl py-6">
                <Plus className="w-4 h-4 mr-2" />
                Add Entry
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Realtime Data Table */}
        <Card className="lg:col-span-2 border-white/5 bg-black/40 backdrop-blur-xl">
          <CardHeader>
            <CardTitle>Recent Entries</CardTitle>
            <CardDescription>Review and extract trends from collected data.</CardDescription>
          </CardHeader>
          <CardContent>
            <RealtimeDataTable initialData={rawData} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
