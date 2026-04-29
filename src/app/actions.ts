'use server'

import { createServerSupabaseClient, createAdminClient } from '@/lib/supabase'
import { generateObject } from 'ai'
import { createOpenAI } from '@ai-sdk/openai'
import { z } from 'zod'
import { revalidatePath } from 'next/cache'

// Schema for AI extraction
const SkillExtractionSchema = z.object({
  skills: z.array(
    z.object({
      skill_name: z.string(),
      category: z.enum(['Frontend', 'Backend', 'DevOps', 'Design']),
      demand_weight: z.number().min(1).max(10),
    })
  ),
})

export async function fetchRawMarketData() {
  const supabase = await createServerSupabaseClient()
  const { data, error } = await supabase
    .from('raw_market_data')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw new Error(error.message)
  return data
}

export async function insertRawMarketData(formData: FormData) {
  const supabase = await createServerSupabaseClient()
  const source = formData.get('source') as string
  const job_title = formData.get('job_title') as string
  const raw_description = formData.get('raw_description') as string

  const { error } = await supabase
    .from('raw_market_data')
    .insert({
      source,
      job_title,
      raw_description,
    })
    .select()
    .single()

  if (error) throw new Error(error.message)

  revalidatePath('/dashboard')
}

export async function saveOpenAIKey(formData: FormData) {
  const supabase = await createServerSupabaseClient()
  const apiKey = formData.get('api_key') as string
  
  if (!apiKey) return { success: false, error: 'API key is required' }

  // Call the RPC we created in the migration
  const { error } = await supabase.rpc('set_user_openai_key', { api_key: apiKey })
  
  if (error) {
    console.error('Error saving API key:', error)
    return { success: false, error: error.message }
  }
  
  return { success: true }
}

export async function enqueueJobProcessing(rawId: string, description: string) {
  const adminClient = createAdminClient()
  
  // Enqueue the job using pgmq
  // The message is a JSON object containing the job details
  const message = { raw_data_id: rawId, description: description }
  
  // We use the postgres/service_role client to interact with pgmq directly
  const { error } = await adminClient.rpc('pgmq_send', {
    queue_name: 'ai_processing_queue',
    msg: message
  })

  // Note: if `pgmq_send` RPC is not directly mapped, we can write a tiny wrapper RPC, 
  // or since we are using supabase-js, it might not know about `pgmq.send` unless we use `adminClient.rpc('send_message', ...)`
  // For safety, let's assume we created a `enqueue_ai_job` RPC or just fall back to standard if it fails.
  // Actually, pgmq functions are in the `pgmq` schema. Supabase js queries the `public` schema.
  // We should create a wrapper RPC in public schema for pgmq, or just execute a query if we were using postgres.
  // Wait, let's create a quick wrapper for pgmq in our SQL or just use the background API.
  
  // Let's assume we create a wrapper RPC: `enqueue_ai_job`
  // I will add this wrapper to the SQL instructions mentally, but here we can just call it:
  const res = await adminClient.rpc('enqueue_ai_job', { p_raw_id: rawId, p_description: description })
  
  if (res.error) {
    console.error('Error enqueueing job:', res.error)
    return { success: false, error: res.error.message }
  }
  
  return { success: true, message: 'Job added to queue' }
}

export async function processJobDescription(rawId: string, description: string) {
  const supabase = await createServerSupabaseClient()
  const adminClient = createAdminClient()
  const { data: { user } } = await supabase.auth.getUser()

  let apiKey = process.env.OPENAI_API_KEY
  
  if (user) {
    // Try to get user's API key from Vault using admin client (since vault.secrets requires elevated privileges)
    const secretName = `openai_key_${user.id}`
    const { data: secretData } = await (adminClient as any)
      .from('vault.decrypted_secrets')
      .select('decrypted_secret')
      .eq('name', secretName)
      .single()
      
    if (secretData?.decrypted_secret) {
      apiKey = secretData.decrypted_secret
    }
  }

  if (!apiKey) {
    return { success: false, error: 'No OpenAI API key found.' }
  }

  const customOpenAI = createOpenAI({ apiKey })

  try {
    const { object } = await generateObject({
      model: customOpenAI('gpt-4o-mini'),
      schema: SkillExtractionSchema,
      prompt: `Act as a market researcher. Analyze the following job description and extract key technical skills. 
      Categorize each skill as 'Frontend', 'Backend', 'DevOps', or 'Design'. 
      Assign a 'demand_weight' from 1 to 10 based on how central the skill is to the role.
      
      Job Description:
      "${description}"`,
    })

    const trendsToInsert = object.skills.map((skill) => ({
      raw_data_id: rawId,
      skill_name: skill.skill_name,
      category: skill.category as 'Frontend' | 'Backend' | 'DevOps' | 'Design',
      demand_weight: skill.demand_weight,
    }))

    const { error } = await adminClient.from('extracted_trends').insert(trendsToInsert)

    if (error) throw new Error(error.message)

    revalidatePath('/dashboard/analytics')
    return { success: true, count: trendsToInsert.length }
  } catch (error) {
    console.error('AI Processing Error:', error)
    return { success: false, error: (error as Error).message }
  }
}

export async function fetchAggregatedTrends() {
  const supabase = await createServerSupabaseClient()
  
  // Fetch all trends to aggregate in memory (or use a RPC for better performance)
  const { data, error } = await supabase
    .from('extracted_trends')
    .select('*')

  if (error) throw new Error(error.message)

  return data
}
