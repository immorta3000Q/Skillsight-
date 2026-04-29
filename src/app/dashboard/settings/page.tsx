import { createServerSupabaseClient } from '@/lib/supabase'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { saveOpenAIKey } from '@/app/actions'

export default async function SettingsPage() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()

  const firstName = user?.user_metadata?.first_name || ''
  const lastName = user?.user_metadata?.last_name || ''
  
  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white/90">Settings</h1>
        <p className="text-neutral-400">Manage your account preferences and configurations.</p>
      </div>

      <Card className="border-white/5 bg-black/40 backdrop-blur-xl">
        <CardHeader>
          <CardTitle>Profile Details</CardTitle>
          <CardDescription>Update your personal information.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-300">First Name</label>
                <Input 
                  defaultValue={firstName}
                  className="bg-white/5 border-white/10 text-white"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-300">Last Name</label>
                <Input 
                  defaultValue={lastName}
                  className="bg-white/5 border-white/10 text-white"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-300">Email Address</label>
              <Input 
                defaultValue={user?.email}
                disabled
                className="bg-white/5 border-white/10 text-neutral-500 opacity-50 cursor-not-allowed"
              />
            </div>
            <div className="pt-4">
              <Button type="button" className="bg-indigo-600 hover:bg-indigo-500">
                Save Changes
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="border-white/5 bg-black/40 backdrop-blur-xl">
        <CardHeader>
          <CardTitle>AI Integration</CardTitle>
          <CardDescription>Configure your OpenAI API key and processing preferences.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={async (formData: FormData) => {
            'use server'
            await saveOpenAIKey(formData)
          }} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-300 flex items-center gap-2">
                OpenAI API Key
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-400">Vault Encrypted</span>
              </label>
              <Input 
                name="api_key"
                type="password"
                placeholder="sk-..."
                className="bg-white/5 border-white/10 text-white placeholder:text-neutral-600 font-mono"
              />
              <p className="text-xs text-neutral-500">Your key is securely encrypted at rest using Supabase Vault.</p>
            </div>
            
            <div className="space-y-4 pt-4 border-t border-white/5">
              <div className="flex items-center justify-between p-4 rounded-xl border border-white/10 bg-white/5">
                <div>
                  <p className="font-medium text-white">Auto-extract Skills</p>
                  <p className="text-sm text-neutral-400">Automatically run AI extraction when new job data is added.</p>
                </div>
                <div className="w-11 h-6 bg-indigo-600 rounded-full border-2 border-transparent relative transition-colors cursor-pointer">
                  <div className="w-5 h-5 bg-white rounded-full absolute right-0 top-0 shadow-sm" />
                </div>
              </div>
            </div>
            
            <div className="pt-2">
              <Button type="submit" className="bg-indigo-600 hover:bg-indigo-500">
                Save AI Settings
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
