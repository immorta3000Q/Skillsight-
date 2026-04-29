import { openai } from '@ai-sdk/openai'
import { streamText } from 'ai'
import { createServerSupabaseClient } from '@/lib/supabase'

// Allow streaming responses up to 30 seconds
export const maxDuration = 30

export async function POST(req: Request) {
  const { messages } = await req.json()

  // Fetch the latest market trends from the database to inject as context
  const supabase = await createServerSupabaseClient()
  const { data: trends, error } = await supabase
    .from('extracted_trends')
    .select('skill_name, category, demand_weight')
    .order('demand_weight', { ascending: false })
    .limit(50)

  let context = "No market data available yet."
  if (trends && trends.length > 0) {
    context = trends.map(t => `${t.skill_name} (${t.category}, Demand: ${t.demand_weight}/10)`).join(', ')
  }

  const systemPrompt = `You are a helpful Market Analytics Assistant for SkillSight.
Your goal is to help users understand the current job market based on data extracted from job descriptions.
Here is the current aggregated market data (top skills and demand out of 10):
${context}

Answer the user's questions based primarily on this data. If they ask something general, you can answer, but always try to tie it back to the specific market trends provided if relevant. Keep your answers concise and informative.`

  const result = streamText({
    model: openai('gpt-4o-mini'),
    system: systemPrompt,
    messages,
  })

  return result.toTextStreamResponse()
}
