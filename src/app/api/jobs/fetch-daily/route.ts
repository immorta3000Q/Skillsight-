import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase'

export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  try {
    // 1. Fetch remote software dev jobs from Remotive API
    const response = await fetch('https://remotive.com/api/remote-jobs?category=software-dev&limit=5')
    if (!response.ok) {
      throw new Error(`Failed to fetch jobs: ${response.statusText}`)
    }

    const data = await response.json()
    const jobs = data.jobs || []

    if (jobs.length === 0) {
      return NextResponse.json({ success: true, message: 'No jobs found' })
    }

    const adminClient = createAdminClient()

    // 2. Format for raw_market_data table
    const formattedJobs = jobs.map((job: any) => ({
      source: 'Remotive API (Automated)',
      job_title: job.title,
      // The API returns HTML description, we can store it directly or strip tags
      raw_description: job.description.replace(/<[^>]*>?/gm, '').trim(),
    }))

    // 3. Insert into database
    const { error } = await adminClient.from('raw_market_data').insert(formattedJobs)

    if (error) {
      throw new Error(error.message)
    }

    // 4. (Optional) We could also automatically enqueue them for AI processing here
    // for (const newJob of insertedJobs) {
    //   await adminClient.rpc('enqueue_ai_job', { ... })
    // }

    return NextResponse.json({ success: true, inserted_count: formattedJobs.length })

  } catch (error: any) {
    console.error('Daily fetch error:', error)
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}
