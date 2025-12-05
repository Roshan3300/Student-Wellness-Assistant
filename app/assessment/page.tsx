"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight, Zap, Star, TrendingUp, Award } from "lucide-react"
import Header from "@/components/Header"
import ProgressBar from "@/components/ProgressBar"
import QuestionStep from "@/components/QuestionStep"
import { ASSESSMENT_QUESTIONS } from "@/lib/constants"

export default function AssessmentPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<number[]>(new Array(ASSESSMENT_QUESTIONS.length).fill(0))
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [streak, setStreak] = useState(0)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }
    setUser(JSON.parse(userData))
    
    // Load streak
    const streakValue = localStorage.getItem("assessmentStreak")
    setStreak(streakValue ? parseInt(streakValue) : 0)
    
    setLoading(false)
  }, [router])

  const handleAnswerChange = (score: number) => {
    const newAnswers = [...answers]
    newAnswers[currentStep] = score
    setAnswers(newAnswers)
  }

  const handleNext = () => {
    if (currentStep < ASSESSMENT_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSkip = () => {
    handleNext()
  }

  const handleSubmit = async () => {
    setLoading(true)
    try {
      // Save assessment response
      const response = await fetch("/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user?.id,
          answers,
          timestamp: new Date().toISOString(),
        }),
      })

      const data = await response.json()

      // Store results with AI analysis and category details
      localStorage.setItem(
        "latestAssessment",
        JSON.stringify({
          score: data.assessment.score,
          category: data.assessment.category,
          categoryDetails: data.assessment.categoryDetails,
          answers,
          aiAnalysis: data.assessment.aiAnalysis,
          timestamp: new Date().toISOString(),
        }),
      )

      // Update streak
      const lastAssessmentDate = localStorage.getItem("lastAssessmentDate")
      const today = new Date().toDateString()
      if (lastAssessmentDate !== today) {
        const currentStreak = parseInt(localStorage.getItem("assessmentStreak") || "0") + 1
        localStorage.setItem("assessmentStreak", currentStreak.toString())
        localStorage.setItem("lastAssessmentDate", today)
        setStreak(currentStreak)
      }

      router.push("/results")
    } catch (err) {
      console.error("Assessment submission failed:", err)
      alert("Failed to submit assessment. Please try again.")
      setLoading(false)
    }
  }

  const progress = ((currentStep + 1) / ASSESSMENT_QUESTIONS.length) * 100
  const question = ASSESSMENT_QUESTIONS[currentStep]
  const allAnswered = answers.every((a) => a !== 0)

  if (loading) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-slate-50">
      <Header user={user} />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back button */}
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mb-8"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>

        {/* Gamification Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">Mental Health Quest 🎮</h1>
              <p className="text-slate-600">Complete the wellness challenge to unlock your mental health insights.</p>
            </div>
            {streak > 0 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="bg-gradient-to-br from-orange-400 to-red-500 text-white px-4 py-2 rounded-lg font-bold text-sm"
              >
                <div className="flex items-center gap-1">
                  <Zap className="w-4 h-4" />
                  {streak} day streak!
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Gamification Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-3 gap-3 mb-8"
        >
          <div className="bg-white rounded-lg p-4 text-center border-2 border-blue-200">
            <Star className="w-5 h-5 mx-auto mb-1 text-blue-600" />
            <div className="text-2xl font-bold text-slate-900">{currentStep + 1}</div>
            <div className="text-xs text-slate-600">Question</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center border-2 border-emerald-200">
            <Award className="w-5 h-5 mx-auto mb-1 text-emerald-600" />
            <div className="text-2xl font-bold text-slate-900">+{currentStep * 10}</div>
            <div className="text-xs text-slate-600">XP Earned</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center border-2 border-purple-200">
            <TrendingUp className="w-5 h-5 mx-auto mb-1 text-purple-600" />
            <div className="text-2xl font-bold text-slate-900">{Math.round(progress)}%</div>
            <div className="text-xs text-slate-600">Progress</div>
          </div>
        </motion.div>

        {/* Progress bar */}
        <ProgressBar current={currentStep + 1} total={ASSESSMENT_QUESTIONS.length} />

        {/* Question card */}
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="card p-8 my-8"
        >
          <QuestionStep question={question} answer={answers[currentStep]} onAnswerChange={handleAnswerChange} />
        </motion.div>

        {/* Navigation */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <button
            onClick={handlePrev}
            disabled={currentStep === 0}
            className="btn-ghost disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>

          <button onClick={handleSkip} className="text-slate-600 hover:text-slate-900 font-medium text-sm">
            Skip
          </button>

          {currentStep === ASSESSMENT_QUESTIONS.length - 1 ? (
            <button
              onClick={handleSubmit}
              disabled={!allAnswered || loading}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {loading ? "Submitting..." : "Submit Assessment"}
              {!loading && <ChevronRight className="w-4 h-4" />}
            </button>
          ) : (
            <button
              onClick={handleNext}
              disabled={answers[currentStep] === 0}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Progress text */}
        <div className="text-center text-slate-600 text-sm">
          Question {currentStep + 1} of {ASSESSMENT_QUESTIONS.length}
        </div>
      </div>
    </div>
  )
}
