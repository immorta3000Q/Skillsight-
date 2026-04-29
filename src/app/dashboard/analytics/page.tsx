import { fetchAggregatedTrends } from '@/app/actions'
import { RealtimeAnalytics } from '@/components/analytics/realtime-analytics'

export default async function AnalyticsPage() {
  const trends = await fetchAggregatedTrends()

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white/90">Analytics</h1>
        <p className="text-neutral-400">Deep dive into market trends and skill distributions.</p>
      </div>

      {!trends || trends.length === 0 ? (
        <div className="h-[400px] flex flex-col items-center justify-center border border-dashed border-white/10 rounded-3xl bg-black/40 backdrop-blur-xl">
          <div className="text-4xl mb-4 opacity-20">📊</div>
          <p className="text-neutral-400 font-medium">No analytics data available yet.</p>
          <p className="text-sm text-neutral-600">Process some job descriptions in the dashboard to see results.</p>
        </div>
      ) : (
        <RealtimeAnalytics initialData={trends} />
      )}
    </div>
  )
}
