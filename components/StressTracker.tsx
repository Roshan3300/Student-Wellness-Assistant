"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Loader2, AlertTriangle } from "lucide-react"
import { motion } from "framer-motion"

interface StressData {
  analysis: string
  data: {
    stressLevel: number
    category: string
    stressors: string[]
    physicalSymptoms: string[]
  }
}

const COMMON_STRESSORS = ["Work/Studies", "Relationships", "Health", "Finance", "Family", "Social", "Time Management"]
const PHYSICAL_SYMPTOMS = ["Headache", "Muscle Tension", "Sleep Issues", "Fatigue", "Rapid Heartbeat", "Stomach Issues", "Difficulty Concentrating"]
const COPING_STRATEGIES = ["Exercise", "Meditation", "Talking to Friends", "Creative Hobbies", "Sleep", "Nature", "Music"]

export default function StressTracker() {
  const [stressLevel, setStressLevel] = useState(5)
  const [selectedStressors, setSelectedStressors] = useState<string[]>([])
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([])
  const [selectedCoping, setSelectedCoping] = useState<string[]>([])
  const [notes, setNotes] = useState("")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<StressData | null>(null)

  const toggleSelection = (item: string, state: string[], setState: (s: string[]) => void) => {
    if (state.includes(item)) {
      setState(state.filter((s) => s !== item))
    } else {
      setState([...state, item])
    }
  }

  const handleSubmit = async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/stress-tracking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stressLevel,
          stressors: selectedStressors,
          copingStrategies: selectedCoping,
          physicalSymptoms: selectedSymptoms,
          notes,
        }),
      })

      const data = await res.json()
      if (res.ok) {
        setResult(data)
      }
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <Card className="p-6 bg-white border-red-200">
        <div className="flex items-center gap-3 mb-6">
          <AlertTriangle className="w-6 h-6 text-red-600" />
          <h2 className="text-xl font-bold text-slate-900">Stress Tracker</h2>
        </div>

        <div className="space-y-6">
          {/* Stress Level */}
          <div>
            <label htmlFor="stress-level-slider" className="block text-sm font-medium text-slate-700 mb-2">
              Current Stress Level: <span className="text-red-600 font-bold">{stressLevel}/10</span>
            </label>
            <input
              id="stress-level-slider"
              type="range"
              min="1"
              max="10"
              value={stressLevel}
              onChange={(e) => setStressLevel(parseInt(e.target.value))}
              className="w-full h-2 bg-red-200 rounded-lg"
              title="Stress level slider"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-2">
              <span>Calm</span>
              <span>Stressed</span>
            </div>
          </div>

          {/* Stressors */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-3">What's causing stress? (select all that apply)</label>
            <div className="flex flex-wrap gap-2">
              {COMMON_STRESSORS.map((stressor) => (
                <button
                  key={stressor}
                  onClick={() => toggleSelection(stressor, selectedStressors, setSelectedStressors)}
                  className={`px-3 py-1 rounded-full text-sm transition ${
                    selectedStressors.includes(stressor)
                      ? "bg-red-600 text-white"
                      : "bg-red-100 text-red-700 hover:bg-red-200"
                  }`}
                >
                  {stressor}
                </button>
              ))}
            </div>
          </div>

          {/* Physical Symptoms */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-3">Physical symptoms?</label>
            <div className="flex flex-wrap gap-2">
              {PHYSICAL_SYMPTOMS.map((symptom) => (
                <button
                  key={symptom}
                  onClick={() => toggleSelection(symptom, selectedSymptoms, setSelectedSymptoms)}
                  className={`px-3 py-1 rounded-full text-sm transition ${
                    selectedSymptoms.includes(symptom)
                      ? "bg-red-600 text-white"
                      : "bg-red-100 text-red-700 hover:bg-red-200"
                  }`}
                >
                  {symptom}
                </button>
              ))}
            </div>
          </div>

          {/* Current Coping */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-3">How are you currently coping?</label>
            <div className="flex flex-wrap gap-2">
              {COPING_STRATEGIES.map((strategy) => (
                <button
                  key={strategy}
                  onClick={() => toggleSelection(strategy, selectedCoping, setSelectedCoping)}
                  className={`px-3 py-1 rounded-full text-sm transition ${
                    selectedCoping.includes(strategy)
                      ? "bg-green-600 text-white"
                      : "bg-green-100 text-green-700 hover:bg-green-200"
                  }`}
                >
                  {strategy}
                </button>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Additional thoughts</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Anything else affecting your stress?"
              className="w-full p-3 border border-slate-300 rounded-lg text-sm"
              rows={3}
            />
          </div>

          <Button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 text-white"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <AlertTriangle className="w-4 h-4 mr-2" />
                Get AI Stress Analysis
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
          <Card className={`p-6 border-2 ${
            result.data.category === "high"
              ? "bg-red-50 border-red-200"
              : result.data.category === "moderate"
              ? "bg-yellow-50 border-yellow-200"
              : "bg-green-50 border-green-200"
          }`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900">Stress Analysis</h3>
              <span className={`text-sm px-3 py-1 rounded-full font-medium ${
                result.data.category === "high"
                  ? "bg-red-100 text-red-700"
                  : result.data.category === "moderate"
                  ? "bg-yellow-100 text-yellow-700"
                  : "bg-green-100 text-green-700"
              }`}>
                {result.data.category === "high" ? "🔴 High" : result.data.category === "moderate" ? "🟡 Moderate" : "🟢 Low"}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div>
                <p className="text-2xl font-bold text-red-600">{result.data.stressLevel}/10</p>
                <p className="text-xs text-slate-600">Stress Level</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{result.data.stressors.length}</p>
                <p className="text-xs text-slate-600">Stressors</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{result.data.physicalSymptoms.length}</p>
                <p className="text-xs text-slate-600">Symptoms</p>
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
