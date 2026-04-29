'use client'

import { useChat } from '@ai-sdk/react'
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Send, Bot, User, Loader2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export default function AIInsightsPage() {
  const { messages, sendMessage, status } = useChat()
  const [input, setInput] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => setInput(e.target.value)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return
    sendMessage({ role: 'user', content: input } as any)
    setInput('')
  }
  
  const isLoading = status === 'submitted' || status === 'streaming'

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <div className="h-[calc(100vh-160px)] flex flex-col">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-white/90">AI Market Insights</h1>
        <p className="text-neutral-400">Ask questions about the current job market trends.</p>
      </div>

      <Card className="flex-1 flex flex-col border-white/5 bg-black/40 backdrop-blur-xl overflow-hidden">
        <CardHeader className="border-b border-white/5 py-4">
          <div className="flex items-center gap-2 text-indigo-400">
            <Bot className="w-5 h-5" />
            <CardTitle className="text-base font-medium">SkillSight Assistant</CardTitle>
          </div>
        </CardHeader>
        
        <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-neutral-500">
              <SparklesIcon className="w-12 h-12 mb-4 opacity-20" />
              <p>Ask me about the most demanded skills, categories, or trends!</p>
              <div className="flex gap-2 mt-4 flex-wrap justify-center">
                <Button variant="outline" size="sm" className="bg-white/5 border-white/10" onClick={() => handleInputChange({ target: { value: 'What are the top 3 frontend skills right now?' } } as any)}>
                  Top frontend skills?
                </Button>
                <Button variant="outline" size="sm" className="bg-white/5 border-white/10" onClick={() => handleInputChange({ target: { value: 'Is DevOps growing in demand?' } } as any)}>
                  Is DevOps growing?
                </Button>
              </div>
            </div>
          ) : (
            messages.map((m) => (
              <div key={m.id} className={`flex gap-3 max-w-[80%] ${m.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  m.role === 'user' ? 'bg-indigo-600' : 'bg-neutral-800 border border-white/10'
                }`}>
                  {m.role === 'user' ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-indigo-400" />}
                </div>
                <div className={`rounded-2xl px-4 py-2.5 text-sm ${
                  m.role === 'user' 
                    ? 'bg-indigo-600 text-white' 
                    : 'bg-white/5 text-neutral-200 border border-white/5'
                }`}>
                  {m.parts?.filter(p => p.type === 'text').map(p => p.type === 'text' ? p.text : '').join('\n') || ''}
                </div>
              </div>
            ))
          )}
          {isLoading && (
            <div className="flex gap-3 max-w-[80%]">
              <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-neutral-800 border border-white/10">
                <Loader2 className="w-4 h-4 text-indigo-400 animate-spin" />
              </div>
              <div className="rounded-2xl px-4 py-2.5 text-sm bg-white/5 text-neutral-400 border border-white/5">
                Thinking...
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </CardContent>

        <CardFooter className="border-t border-white/5 p-4 bg-black/20">
          <form onSubmit={handleSubmit} className="flex w-full gap-2 relative">
            <Input
              value={input}
              onChange={handleInputChange}
              placeholder="Ask about market trends..."
              className="flex-1 bg-white/5 border-white/10 focus-visible:ring-indigo-500 rounded-xl pr-12 h-12"
            />
            <Button 
              type="submit" 
              disabled={isLoading || !(input || '').trim()}
              size="icon"
              className="absolute right-1 top-1 h-10 w-10 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-white"
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  )
}

function SparklesIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
    </svg>
  )
}
