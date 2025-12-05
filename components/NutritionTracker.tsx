"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Loader2, Apple } from "lucide-react"
import { motion } from "framer-motion"

interface NutritionData {
  analysis: string
  data: {
    mealsLogged: number
    hydration: number
    nutritionScore: string
  }
}

export default function NutritionTracker() {
  const [meals, setMeals] = useState<Array<{ mealType: string; description: string }>>([
    { mealType: "Breakfast", description: "" },
  ])
  const [hydration, setHydration] = useState("6")
  const [mealTiming, setMealTiming] = useState("")
  const [restrictions, setRestrictions] = useState("")
  const [notes, setNotes] = useState("")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<NutritionData | null>(null)

  const addMeal = () => {
    setMeals([...meals, { mealType: "", description: "" }])
  }

  const updateMeal = (index: number, field: string, value: string) => {
    const newMeals = [...meals]
    newMeals[index] = { ...newMeals[index], [field]: value }
    setMeals(newMeals)
  }

  const removeMeal = (index: number) => {
    setMeals(meals.filter((_, i) => i !== index))
  }

  const handleSubmit = async () => {
    if (meals.some((m) => !m.mealType || !m.description)) {
      alert("Please fill in all meal details")
      return
    }

    setLoading(true)
    try {
      const res = await fetch("/api/nutrition-tracking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          meals,
          hydration: parseInt(hydration),
          mealTiming,
          restrictions: restrictions ? restrictions.split(",").map((r) => r.trim()) : [],
          notes,
        }),
      })

      const data = await res.json()
      if (res.ok) {
        setResult(data)
        setMeals([{ mealType: "Breakfast", description: "" }])
        setHydration("6")
        setMealTiming("")
        setRestrictions("")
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
      <Card className="p-6 bg-white border-green-200">
        <div className="flex items-center gap-3 mb-6">
          <Apple className="w-6 h-6 text-green-600" />
          <h2 className="text-xl font-bold text-slate-900">Nutrition Tracker</h2>
        </div>

        <div className="space-y-4">
          {/* Meals */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-3">Meals Today</label>
            <div className="space-y-3">
              {meals.map((meal, idx) => (
                <div key={idx} className="flex gap-2">
                  <Input
                    value={meal.mealType}
                    onChange={(e) => updateMeal(idx, "mealType", e.target.value)}
                    placeholder="e.g., Breakfast, Lunch, Snack..."
                    className="w-32"
                  />
                  <Input
                    value={meal.description}
                    onChange={(e) => updateMeal(idx, "description", e.target.value)}
                    placeholder="What did you eat?"
                    className="flex-1"
                  />
                  {meals.length > 1 && (
                    <button
                      onClick={() => removeMeal(idx)}
                      className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button
              onClick={addMeal}
              className="mt-3 px-4 py-2 text-sm text-green-600 border border-green-300 rounded-lg hover:bg-green-50 transition"
            >
              + Add Meal
            </button>
          </div>

          {/* Hydration */}
          <div>
            <label htmlFor="hydration" className="block text-sm font-medium text-slate-700 mb-2">
              Water Intake: <span className="text-green-600">{hydration} glasses</span>
            </label>
            <input
              id="hydration"
              type="range"
              min="0"
              max="15"
              value={hydration}
              onChange={(e) => setHydration(e.target.value)}
              className="w-full h-2 bg-green-200 rounded-lg"
              title="Water intake slider"
            />
          </div>

          {/* Meal Timing */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Meal Timing (optional)
            </label>
            <Input
              value={mealTiming}
              onChange={(e) => setMealTiming(e.target.value)}
              placeholder="e.g., Regular intervals, skipped meals, late dinner..."
            />
          </div>

          {/* Restrictions */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Dietary Restrictions (comma-separated)
            </label>
            <Input
              value={restrictions}
              onChange={(e) => setRestrictions(e.target.value)}
              placeholder="e.g., Vegetarian, Gluten-free, Dairy-free..."
            />
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Additional Notes
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any other health info?"
              className="w-full p-3 border border-slate-300 rounded-lg text-sm"
              rows={2}
            />
          </div>

          <Button
            onClick={handleSubmit}
            disabled={loading || meals.some((m) => !m.mealType || !m.description)}
            className="w-full bg-green-600 hover:bg-green-700 text-white"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Apple className="w-4 h-4 mr-2" />
                Get Nutrition Analysis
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
          <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900">Nutrition Analysis</h3>
              <span className="text-2xl font-bold text-green-600">{result.data.nutritionScore}/10</span>
            </div>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">{result.data.mealsLogged}</p>
                <p className="text-xs text-slate-600">Meals</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">{result.data.hydration}</p>
                <p className="text-xs text-slate-600">Glasses of Water</p>
              </div>
              <div className="text-center">
                <p className={`text-2xl font-bold ${parseFloat(result.data.nutritionScore) >= 7 ? "text-green-600" : "text-yellow-600"}`}>
                  {parseFloat(result.data.nutritionScore) >= 7 ? "✓" : "!"}
                </p>
                <p className="text-xs text-slate-600">Health Score</p>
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
