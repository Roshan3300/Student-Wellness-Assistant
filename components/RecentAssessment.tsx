"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Calendar } from "lucide-react"

export default function RecentAssessment() {
  // Mock recent assessment
  const recent = {
    score: 42,
    category: "MILD CONCERN",
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toLocaleDateString(),
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="card p-6"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Latest Assessment</h2>
          <p className="text-sm text-slate-600 mt-1 flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {recent.date}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-slate-50 rounded-lg p-4">
          <p className="text-xs text-slate-600 font-medium mb-1">Wellness Score</p>
          <p className="text-2xl font-bold text-blue-600">{recent.score}</p>
          <p className="text-xs text-slate-500 mt-1">out of 50</p>
        </div>
        <div className="bg-slate-50 rounded-lg p-4">
          <p className="text-xs text-slate-600 font-medium mb-1">Category</p>
          <p className="text-sm font-bold text-yellow-600">{recent.category}</p>
        </div>
      </div>

      <Link
        href="/results"
        className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium text-sm"
      >
        View Full Results
        <ArrowRight className="w-3 h-3" />
      </Link>
    </motion.div>
  )
}
