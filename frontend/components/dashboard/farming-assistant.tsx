'use client'

import { useState, useRef, useEffect } from 'react'
import Markdown from 'react-markdown'
interface Message {
  type: 'bot' | 'user'
  text: string
}

// 🔥 NEW: Backend API call
async function getBotResponse(input: string): Promise<string> {
  try {
    const res = await fetch("http://localhost:5001/api/chatbot/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: input }),
    })

    const data = await res.json()
    return data.response
  } catch (error) {
    return "⚠️ Error connecting to AI service."
  }
}

export function FarmingAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      type: 'bot',
      text: "Hello! I'm your AI farming advisor. Ask me about irrigation, crop health, or soil conditions.",
    },
  ])
  const [input, setInput] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = { type: 'user', text: input }
    setMessages((prev) => [...prev, userMessage])
    setInput('')

    // 🔥 Call backend instead of local function
    const botResponse = await getBotResponse(input)

    setMessages((prev) => [...prev, { type: 'bot', text: botResponse }])
  }

  return (
    <div className="bg-white dark:bg-[#171d16] rounded-lg p-6 flex flex-col h-full">
      <h2 className="text-xs font-semibold text-[#5a6357] dark:text-[#8a9e86] uppercase tracking-wider mb-4">
        AI Farming Assistant
      </h2>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-3 mb-4"
        style={{
          scrollbarWidth: 'thin',
          scrollbarColor: 'var(--fs-border) transparent',
        }}
      >
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs px-4 py-2 rounded-lg text-sm leading-relaxed ${
                msg.type === 'user'
                  ? 'bg-white dark:bg-[#1e2620] text-foreground border border-[#dde0d8] dark:border-[#2a342a]'
                  : 'bg-white dark:bg-[#1e2620] text-foreground border border-[#dde0d8] dark:border-[#2a342a]'
              }`}
            >
              <Markdown>{msg.text}</Markdown>
            </div>
          </div> 
        ))}
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask about your crops..."
          className="flex-1 px-3 py-2 border border-[#dde0d8] dark:border-[#2a342a] rounded-lg bg-white dark:bg-[#1e2620] text-foreground text-sm outline-none focus:ring-2 focus:ring-[#1a7a52]"
        />
        <button
          onClick={handleSend}
          className="px-4 py-2 bg-[#1a7a52] dark:bg-[#3db87a] text-white rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
        >
          Send
        </button>
      </div>
    </div>
  )
}