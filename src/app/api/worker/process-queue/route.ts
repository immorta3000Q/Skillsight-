import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase'
import { processJobDescription } from '@/app/actions'

// This can be triggered by pg_cron or Vercel Cron.
// We set dynamic = 'force-dynamic' so it always runs on request.
export const dynamic = 'force-dynamic'
export const maxDuration = 60 // Allow 60 seconds for processing

export async function POST(req: Request) {
  // Add basic security check (e.g. cron secret) if running in production
  
  const adminClient = createAdminClient()

  // 1. Dequeue a job
  const { data: messages, error: readError } = await adminClient.rpc('dequeue_ai_job')

  if (readError) {
    return NextResponse.json({ success: false, error: 'Failed to read queue', details: readError.message }, { status: 500 })
  }

  if (!messages || messages.length === 0) {
    return NextResponse.json({ success: true, message: 'Queue is empty' })
  }

  const job = messages[0]
  const msgId = job.msg_id
  const payload = job.message // { raw_data_id, description }

  try {
    // 2. Process Job
    const result = await processJobDescription(payload.raw_data_id, payload.description)

    if (result.success) {
      // 3. Delete from Queue on Success
      await adminClient.rpc('delete_ai_job', { p_msg_id: msgId })
      return NextResponse.json({ success: true, message: 'Job processed and deleted from queue', job_id: msgId })
    } else {
      // Keep in queue (visibility timeout will expire and it can be retried or sent to DLQ later)
      return NextResponse.json({ success: false, error: 'Failed to process AI', details: result.error }, { status: 500 })
    }

  } catch (err: any) {
    console.error('Queue processing error:', err)
    return NextResponse.json({ success: false, error: err.message }, { status: 500 })
  }
}
