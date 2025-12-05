"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { AlertCircle, BookOpen, Send, Loader2, Lightbulb } from "lucide-react"
import { motion } from "framer-motion"

interface JournalResponse {
  response: string
  sentiment: string
  entryLength: number
  timestamp: string
}

export default function JournalAssistant() {
  const [entry, setEntry] = useState("")
  const [loading, setLoading] = useState(false)
  const [response, setResponse] = useState<JournalResponse | null>(null)
  const [moodBefore, setMoodBefore] = useState("")

  const handleSubmit = async () => {
    if (!entry.trim()) return

    setLoading(true)

    try {
      const res = await fetch("/api/journal-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          journalEntry: entry,
          moodBefore,
        }),
      })

      const data = await res.json()
      if (res.ok) {
        setResponse(data)
      }
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-4">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Journal Assistant</h1>
              <p className="text-slate-600">Reflect, process, and grow through guided journaling</p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Input Section */}
          <div className="lg:col-span-2">
            <Card className="p-6 bg-white border-purple-200">
              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  How are you feeling right now?
                </label>
                <div className="flex gap-2 flex-wrap mb-4">
                  {["Happy", "Sad", "Anxious", "Calm", "Stressed", "Hopeful"].map((mood) => (
                    <button
                      key={mood}
                      onClick={() => setMoodBefore(mood)}
                      className={`px-3 py-1 rounded-full text-sm transition ${
                        moodBefore === mood
                          ? "bg-purple-600 text-white"
                          : "bg-purple-100 text-purple-700 hover:bg-purple-200"
                      }`}
                    >
                      {mood}
                    </button>
                  ))}
                </div>
              </div>

              <label className="block text-sm font-medium text-slate-700 mb-2">
                What's on your mind?
              </label>
              <Textarea
                value={entry}
                onChange={(e) => setEntry(e.target.value)}
                placeholder="Write freely... Your thoughts, feelings, experiences, anything you want to process..."
                className="w-full h-48 mb-4"
              />

              <div className="flex gap-2">
                <Button
                  onClick={handleSubmit}
                  disabled={loading || !entry.trim()}
                  className="flex-1 bg-purple-600 hover:bg-purple-700 text-white"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Get AI Reflection
                    </>
                  )}
                </Button>
              </div>
            </Card>
          </div>

          {/* Tips Section */}
          <Card className="p-4 bg-white border-purple-200 h-fit">
            <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-yellow-500" />
              Journaling Tips
            </h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>• Write without judgment</li>
              <li>• Be honest with yourself</li>
              <li>• Focus on feelings, not facts</li>
              <li>• Explore the "why" behind emotions</li>
              <li>• Let the AI help you reflect</li>
              <li>• No right or wrong answers</li>
            </ul>
          </Card>
        </div>

        {/* AI Response */}
        {response && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6"
          >
            <Card className="p-6 bg-white border-purple-200">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-900">AI Reflection</h2>
                <div className="flex gap-2">
                  <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                    Sentiment: {response.sentiment}
                  </span>
                  <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-full">
                    {response.entryLength} characters
                  </span>
                </div>
              </div>
              <div className="text-slate-700 whitespace-pre-wrap leading-relaxed bg-purple-50 p-4 rounded-lg">
                {response.response}
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  )
}
