import { createServerSupabaseClient } from '@/lib/supabase'
import { DashboardShell } from './dashboard-shell'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <DashboardShell user={user}>
      {children}
    </DashboardShell>
  )
}
