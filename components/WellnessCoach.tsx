"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { AlertCircle, Send, Loader2, Heart, BookOpen, BarChart3, Zap } from "lucide-react"
import { motion } from "framer-motion"

interface Message {
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

export default function WellnessCoach() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I'm your MindWell Wellness Coach. I'm here to support your mental health journey with personalized guidance, coping strategies, and evidence-based wellness advice. What's on your mind today?",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [moodContext, setMoodContext] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      role: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setLoading(true)

    try {
      const response = await fetch("/api/wellness-coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: input,
          moodContext,
        }),
      })

      const data = await response.json()

      if (response.ok && data.response) {
        const assistantMessage: Message = {
          role: "assistant",
          content: data.response,
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, assistantMessage])
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: "I encountered an issue. Please try again.",
            timestamp: new Date(),
          },
        ])
      }
    } catch (error) {
      console.error("Error:", error)
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Connection error. Please check your internet and try again.",
          timestamp: new Date(),
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Wellness Coach</h1>
              <p className="text-slate-600">Personalized mental health guidance</p>
            </div>
          </div>

          <Card className="p-4 bg-white border-blue-200">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Current Mood (optional)
            </label>
            <Input
              value={moodContext}
              onChange={(e) => setMoodContext(e.target.value)}
              placeholder="e.g., Feeling anxious, tired, stressed..."
              className="w-full"
            />
          </Card>
        </motion.div>

        {/* Messages */}
        <Card className="h-96 overflow-y-auto mb-4 p-4 bg-white border-blue-200">
          <div className="space-y-4">
            {messages.map((msg, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-xs rounded-lg p-4 ${
                    msg.role === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-slate-100 text-slate-900"
                  }`}
                >
                  <p className="text-sm">{msg.content}</p>
                  <span className="text-xs opacity-70 mt-1 block">
                    {msg.timestamp.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              </motion.div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-slate-100 rounded-lg p-4">
                  <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </Card>

        {/* Input */}
        <div className="flex gap-2">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault()
                handleSendMessage()
              }
            }}
            placeholder="Share what's on your mind... (Shift+Enter for new line)"
            className="flex-1"
            disabled={loading}
          />
          <Button
            onClick={handleSendMessage}
            disabled={loading || !input.trim()}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </Button>
        </div>

        {/* Feature badges */}
        <div className="mt-8 grid grid-cols-2 gap-3">
          <Card className="p-3 bg-white border-blue-100 text-center">
            <BookOpen className="w-5 h-5 mx-auto text-blue-600 mb-1" />
            <p className="text-xs font-medium text-slate-700">Evidence-Based</p>
          </Card>
          <Card className="p-3 bg-white border-blue-100 text-center">
            <Heart className="w-5 h-5 mx-auto text-red-500 mb-1" />
            <p className="text-xs font-medium text-slate-700">Empathetic</p>
          </Card>
          <Card className="p-3 bg-white border-blue-100 text-center">
            <BarChart3 className="w-5 h-5 mx-auto text-green-600 mb-1" />
            <p className="text-xs font-medium text-slate-700">Personalized</p>
          </Card>
          <Card className="p-3 bg-white border-blue-100 text-center">
            <Zap className="w-5 h-5 mx-auto text-yellow-500 mb-1" />
            <p className="text-xs font-medium text-slate-700">24/7 Support</p>
          </Card>
        </div>
      </div>
    </div>
  )
}
