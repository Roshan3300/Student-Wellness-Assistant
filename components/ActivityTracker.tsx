"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Loader2, Activity, Zap } from "lucide-react"
import { motion } from "framer-motion"

interface ActivityData {
  feedback: string
  data: {
    exerciseType: string
    duration: number
    intensity: number
    calories: string
    effortScore: string
  }
}

export default function ActivityTracker() {
  const [exerciseType, setExerciseType] = useState("")
  const [duration, setDuration] = useState("")
  const [intensity, setIntensity] = useState(5)
  const [calories, setCalories] = useState("")
  const [notes, setNotes] = useState("")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<ActivityData | null>(null)

  const handleSubmit = async () => {
    if (!duration || !exerciseType) return

    setLoading(true)
    try {
      const res = await fetch("/api/activity-tracking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          exerciseType,
          duration: parseInt(duration),
          intensity: parseInt(intensity.toString()),
          calories: calories ? parseInt(calories) : undefined,
          notes,
        }),
      })

      const data = await res.json()
      if (res.ok) {
        setResult(data)
        setExerciseType("")
        setDuration("")
        setIntensity(5)
        setCalories("")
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
      <Card className="p-6 bg-white border-orange-200">
        <div className="flex items-center gap-3 mb-6">
          <Activity className="w-6 h-6 text-orange-600" />
          <h2 className="text-xl font-bold text-slate-900">Activity Tracker</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Exercise Type
            </label>
            <Input
              value={exerciseType}
              onChange={(e) => setExerciseType(e.target.value)}
              placeholder="e.g., Running, Yoga, Basketball, Gym..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Duration (minutes)
              </label>
              <Input
                type="number"
                min="1"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="e.g., 30"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Calories (optional)
              </label>
              <Input
                type="number"
                min="0"
                value={calories}
                onChange={(e) => setCalories(e.target.value)}
                placeholder="e.g., 250"
              />
            </div>
          </div>

          <div>
            <label htmlFor="activity-intensity" className="block text-sm font-medium text-slate-700 mb-2">
              Intensity: <span className="text-orange-600">{intensity}/10</span>
            </label>
            <input
              id="activity-intensity"
              type="range"
              min="1"
              max="10"
              value={intensity}
              onChange={(e) => setIntensity(parseInt(e.target.value))}
              className="w-full h-2 bg-orange-200 rounded-lg"
              title="Intensity slider"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>Light</span>
              <span>Moderate</span>
              <span>Intense</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Notes (optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="How did you feel? Any challenges or achievements?"
              className="w-full p-3 border border-slate-300 rounded-lg text-sm"
              rows={3}
            />
          </div>

          <Button
            onClick={handleSubmit}
            disabled={loading || !duration || !exerciseType}
            className="w-full bg-orange-600 hover:bg-orange-700 text-white"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Activity className="w-4 h-4 mr-2" />
                Get AI Feedback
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
          <Card className="p-6 bg-gradient-to-br from-orange-50 to-red-50 border-orange-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900">Activity Feedback</h3>
              <Zap className="w-6 h-6 text-orange-600" />
            </div>
            <div className="grid grid-cols-4 gap-4 mb-6">
              <div className="text-center">
                <p className="text-lg font-bold text-orange-600">{result.data.duration}</p>
                <p className="text-xs text-slate-600">Minutes</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-orange-600">{result.data.intensity}</p>
                <p className="text-xs text-slate-600">Intensity</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-orange-600">{result.data.effortScore}</p>
                <p className="text-xs text-slate-600">Effort Score</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-orange-600">{result.data.calories}</p>
                <p className="text-xs text-slate-600">Est. Calories</p>
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg text-slate-700 whitespace-pre-wrap text-sm leading-relaxed">
              {result.feedback}
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  )
}
