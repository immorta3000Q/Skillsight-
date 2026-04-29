'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { signup } from '@/app/auth-actions'
import { Loader2 } from 'lucide-react'

export default function SignupPage() {
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  async function onSubmit(formData: FormData) {
    setIsLoading(true)
    setError(null)
    const result = await signup(formData)
    if (result?.error) {
      setError(result.error)
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-black/90">
      <div className="absolute inset-0 bg-cyan-500/10 blur-[120px] rounded-full -z-10" />
      <Card className="w-full max-w-md border-white/10 bg-black/40 backdrop-blur-xl">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl font-bold tracking-tight bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
            Create an account
          </CardTitle>
          <CardDescription className="text-neutral-400">
            Enter your details to get started with SkillSight
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={onSubmit} className="space-y-4">
            {error && (
              <div className="p-3 text-sm text-red-400 bg-red-400/10 border border-red-400/20 rounded-lg text-center">
                {error}
              </div>
            )}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-300">First name</label>
                <Input 
                  name="first_name" 
                  placeholder="John" 
                  required 
                  className="bg-white/5 border-white/10 text-white placeholder:text-neutral-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-300">Last name</label>
                <Input 
                  name="last_name" 
                  placeholder="Doe" 
                  required 
                  className="bg-white/5 border-white/10 text-white placeholder:text-neutral-500"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-300">Email</label>
              <Input 
                name="email" 
                type="email" 
                placeholder="m@example.com" 
                required 
                className="bg-white/5 border-white/10 text-white placeholder:text-neutral-500"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-300">Password</label>
              <Input 
                name="password" 
                type="password" 
                required 
                className="bg-white/5 border-white/10 text-white placeholder:text-neutral-500"
              />
            </div>
            <Button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-500 text-white" disabled={isLoading}>
              {isLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
              Sign Up
            </Button>
          </form>
          <div className="mt-6 text-center text-sm text-neutral-400">
            Already have an account?{' '}
            <Link href="/login" className="text-cyan-400 hover:text-cyan-300 hover:underline">
              Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
