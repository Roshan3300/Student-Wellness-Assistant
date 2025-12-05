"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AlertCircle, Loader2, Zap } from "lucide-react"
import { motion } from "framer-motion"

interface MindfulnessGuide {
  exercise: {
    name: string
    duration: string
    description: string
  }
  guidedInstruction: string
  stressLevel: number
  recommendedTime: string
}

export default function MindfulnessGuide() {
  const [stressLevel, setStressLevel] = useState(5)
  const [preference, setPreference] = useState("breathing")
  const [timeAvailable, setTimeAvailable] = useState("5")
  const [loading, setLoading] = useState(false)
  const [guide, setGuide] = useState<MindfulnessGuide | null>(null)

  const handleGenerateGuide = async () => {
    setLoading(true)

    try {
      const res = await fetch("/api/mindfulness-guide", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stressLevel,
          preference,
          timeAvailable,
        }),
      })

      const data = await res.json()
      if (res.ok) {
        setGuide(data)
      }
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-cyan-100 p-4">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-500 to-cyan-600 flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Mindfulness Guide</h1>
              <p className="text-slate-600">AI-guided breathing and relaxation exercises</p>
            </div>
          </div>
        </motion.div>

        {!guide ? (
          <Card className="p-6 bg-white border-green-200">
            <div className="space-y-6">
              {/* Stress Level */}
              <div>
                <label htmlFor="stress-level" className="block text-sm font-medium text-slate-700 mb-3">
                  Current Stress Level: <span className="text-green-600 font-bold">{stressLevel}/10</span>
                </label>
                <input
                  id="stress-level"
                  type="range"
                  min="1"
                  max="10"
                  value={stressLevel}
                  onChange={(e) => setStressLevel(parseInt(e.target.value))}
                  className="w-full h-2 bg-green-200 rounded-lg appearance-none cursor-pointer"
                  title="Stress level slider"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-2">
                  <span>Calm</span>
                  <span>Stressed</span>
                </div>
              </div>

              {/* Exercise Preference */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-3">
                  Preferred Exercise
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: "breathing", label: "🫁 Breathing" },
                    { id: "meditation", label: "🧘 Meditation" },
                    { id: "grounding", label: "🌍 Grounding" },
                    { id: "progressive", label: "💆 Progressive" },
                  ].map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setPreference(option.id)}
                      className={`p-3 rounded-lg text-sm font-medium transition ${
                        preference === option.id
                          ? "bg-green-600 text-white"
                          : "bg-green-100 text-slate-700 hover:bg-green-200"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Available */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-3">
                  Time Available
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {["5", "10", "15", "20"].map((time) => (
                    <button
                      key={time}
                      onClick={() => setTimeAvailable(time)}
                      className={`p-2 rounded-lg text-sm font-medium transition ${
                        timeAvailable === time
                          ? "bg-green-600 text-white"
                          : "bg-green-100 text-slate-700 hover:bg-green-200"
                      }`}
                    >
                      {time} min
                    </button>
                  ))}
                </div>
              </div>

              {/* Generate Button */}
              <Button
                onClick={handleGenerateGuide}
                disabled={loading}
                className="w-full bg-green-600 hover:bg-green-700 text-white h-12 text-base"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Generating Your Guide...
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5 mr-2" />
                    Generate Personalized Guide
                  </>
                )}
              </Button>
            </div>
          </Card>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="p-6 bg-white border-green-200">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-slate-900">{guide.exercise.name}</h2>
                  <span className="text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full">
                    {guide.exercise.duration}
                  </span>
                </div>
                <p className="text-slate-600 mb-4">{guide.exercise.description}</p>
              </div>

              {/* Guided Instruction */}
              <div className="bg-green-50 p-6 rounded-lg mb-6 border border-green-200">
                <p className="text-slate-700 whitespace-pre-wrap leading-relaxed text-base">
                  {guide.guidedInstruction}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button
                  onClick={() => setGuide(null)}
                  className="flex-1 bg-slate-200 text-slate-900 hover:bg-slate-300"
                >
                  Try Another
                </Button>
                <Button
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                >
                  Start Exercise
                </Button>
              </div>

              {/* Tips */}
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-900">
                  <AlertCircle className="w-4 h-4 inline mr-2" />
                  Find a quiet, comfortable space. Close your eyes and follow along at your own pace.
                </p>
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  )
}
