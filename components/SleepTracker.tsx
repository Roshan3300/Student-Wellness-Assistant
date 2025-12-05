"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Loader2, Moon, TrendingDown } from "lucide-react"
import { motion } from "framer-motion"

interface SleepData {
  analysis: string
  data: {
    hoursSlept: number
    quality: number
    status: string
  }
}

export default function SleepTracker() {
  const [hoursSlept, setHoursSlept] = useState("")
  const [quality, setQuality] = useState(5)
  const [bedTime, setBedTime] = useState("")
  const [wakeTime, setWakeTime] = useState("")
  const [notes, setNotes] = useState("")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<SleepData | null>(null)

  const handleSubmit = async () => {
    if (!hoursSlept) return

    setLoading(true)
    try {
      const res = await fetch("/api/sleep-tracking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          hoursSlept: parseFloat(hoursSlept),
          quality: parseInt(quality.toString()),
          bedTime,
          wakeTime,
          notes,
        }),
      })

      const data = await res.json()
      if (res.ok) {
        setResult(data)
        setHoursSlept("")
        setQuality(5)
        setBedTime("")
        setWakeTime("")
        setNotes("")
      }
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <Card className="p-6 bg-white border-blue-200">
        <div className="flex items-center gap-3 mb-6">
          <Moon className="w-6 h-6 text-blue-600" />
          <h2 className="text-xl font-bold text-slate-900">Sleep Tracker</h2>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Hours Slept
              </label>
              <Input
                type="number"
                step="0.5"
                min="0"
                max="24"
                value={hoursSlept}
                onChange={(e) => setHoursSlept(e.target.value)}
                placeholder="e.g., 7.5"
              />
            </div>
            <div>
              <label htmlFor="sleep-quality" className="block text-sm font-medium text-slate-700 mb-2">
                Sleep Quality: <span className="text-blue-600">{quality}/10</span>
              </label>
              <input
                id="sleep-quality"
                type="range"
                min="1"
                max="10"
                value={quality}
                onChange={(e) => setQuality(parseInt(e.target.value))}
                className="w-full h-2 bg-blue-200 rounded-lg"
                title="Sleep quality slider"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Bed Time
              </label>
              <Input
                type="time"
                value={bedTime}
                onChange={(e) => setBedTime(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Wake Time
              </label>
              <Input
                type="time"
                value={wakeTime}
                onChange={(e) => setWakeTime(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Notes (optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="How did you feel? Any disturbances?"
              className="w-full p-3 border border-slate-300 rounded-lg text-sm"
              rows={3}
            />
          </div>

          <Button
            onClick={handleSubmit}
            disabled={loading || !hoursSlept}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 mr-2" />
                Get AI Sleep Analysis
              </>
            )}
          </Button>
        </div>
      </Card>

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900">Sleep Analysis</h3>
              <span className={`text-sm px-3 py-1 rounded-full font-medium ${
                result.data.status === "good"
                  ? "bg-green-100 text-green-700"
                  : result.data.status === "fair"
                  ? "bg-yellow-100 text-yellow-700"
                  : "bg-red-100 text-red-700"
              }`}>
                {result.data.status === "good" ? "✓ Good" : result.data.status === "fair" ? "⚠ Fair" : "✗ Poor"}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">{result.data.hoursSlept}</p>
                <p className="text-xs text-slate-600">Hours Slept</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">{result.data.quality}/10</p>
                <p className="text-xs text-slate-600">Quality</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">{result.data.hoursSlept < 7 ? "⚠" : "✓"}</p>
                <p className="text-xs text-slate-600">Healthy Range</p>
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg text-slate-700 whitespace-pre-wrap text-sm leading-relaxed">
              {result.analysis}
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  )
}
