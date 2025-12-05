"use client"

import { motion } from "framer-motion"

interface QuestionStepProps {
  question: {
    id: number
    q: string
    reverse?: boolean
  }
  answer: number
  onAnswerChange: (score: number) => void
}

const labels = ["Never", "Rarely", "Sometimes", "Often", "Always"]

export default function QuestionStep({ question, answer, onAnswerChange }: QuestionStepProps) {
  const handleChange = (value: number) => {
    // Apply reverse scoring if needed
    const scoreToSave = question.reverse ? 6 - value : value
    onAnswerChange(scoreToSave)
  }

  return (
    <div>
      <h2 className="text-xl font-semibold text-slate-900 mb-8">{question.q}</h2>

      <div className="space-y-4">
        {labels.map((label, idx) => {
          const displayValue = idx + 1
          const actualValue = question.reverse ? 6 - displayValue : displayValue
          const isSelected = answer === actualValue

          return (
            <motion.button
              key={idx}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleChange(displayValue)}
              className={`w-full flex items-center gap-4 p-4 rounded-lg border-2 transition-all ${
                isSelected
                  ? "border-blue-600 bg-blue-50 shadow-md"
                  : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                  isSelected ? "border-blue-600 bg-blue-600" : "border-slate-300"
                }`}
              >
                {isSelected && (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-2 h-2 bg-white rounded-full" />
                )}
              </div>
              <span className={`font-medium ${isSelected ? "text-blue-600" : "text-slate-700"}`}>{label}</span>
            </motion.button>
          )
        })}
      </div>

      {/* Legend */}
      <div className="mt-8 pt-6 border-t border-slate-200">
        <p className="text-xs text-slate-500 mb-3 font-medium">Response scale:</p>
        <div className="grid grid-cols-5 gap-2">
          {labels.map((label, idx) => (
            <div key={idx} className="text-center">
              <p className="text-xs font-semibold text-slate-700 mb-1">{idx + 1}</p>
              <p className="text-xs text-slate-500">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
