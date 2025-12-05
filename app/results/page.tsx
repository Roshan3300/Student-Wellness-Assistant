"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { motion } from "framer-motion"
import { Download, Share2, Home, CheckCircle, AlertCircle, Lightbulb, Phone, ChevronDown, Award } from "lucide-react"
import Header from "@/components/Header"
import { getCategoryColor, getCategoryRecommendations } from "@/lib/utils"

export default function ResultsPage() {
  const router = useRouter()
  const [assessment, setAssessment] = useState<any>(null)
  const [recommendations, setRecommendations] = useState<string[]>([])
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [expandedAI, setExpandedAI] = useState(false)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }
    setUser(JSON.parse(userData))

    const assessmentData = localStorage.getItem("latestAssessment")
    if (!assessmentData) {
      router.push("/assessment")
      return
    }

    const data = JSON.parse(assessmentData)
    setAssessment(data)
    // Use AI-generated recommendations if available
    if (data.categoryDetails?.recommendations) {
      setRecommendations(data.categoryDetails.recommendations)
    } else {
      setRecommendations(getCategoryRecommendations(data.category))
    }
    setLoading(false)
  }, [router])

  const handleExportPDF = async () => {
    // Mock PDF export - in production, use jsPDF or html2pdf
    alert("PDF export would be implemented here using jsPDF or html2pdf library")
    console.log("Exporting assessment results as PDF...")
  }

  const handleShare = () => {
    const shareLink = `${window.location.origin}/dashboard?share=${assessment?.timestamp}`
    navigator.clipboard.writeText(shareLink)
    alert("Share link copied to clipboard!")
  }

  if (loading) return null
  if (!assessment) return null

  const { score, category, categoryDetails, aiAnalysis } = assessment
  
  // Use new category details if available, otherwise fallback to old logic
  let displayCategory = category
  let categoryIcon = "🌟"
  let categoryColor = "text-emerald-600"
  let categoryBgColor = "bg-emerald-50"
  
  if (categoryDetails) {
    displayCategory = categoryDetails.level
    categoryIcon = categoryDetails.icon
    categoryColor = `text-${categoryDetails.color}-600`
    categoryBgColor = `bg-${categoryDetails.color}-50`
  }

  const { color, icon: CategoryIcon, bgColor } = getCategoryColor(category)

  const aiInsight = aiAnalysis || `Based on your assessment responses, we've identified that you're experiencing ${category.toLowerCase()} wellness concerns. This is important to address proactively. Here are our key observations:\n\n1. You scored ${score} out of 50, which indicates ${category === "HIGH CONCERN" ? "significant stress and emotional challenges that require immediate attention" : category === "MODERATE CONCERN" ? "noticeable stress levels that would benefit from targeted coping strategies" : category === "MILD CONCERN" ? "some areas where minor adjustments could improve your wellbeing" : "a strong foundation for wellness that should be maintained with preventive practices"}.\n\n2. The areas most impacting your score appear to be stress management, sleep quality, and emotional regulation. Consider focusing on these first.\n\n3. We strongly recommend connecting with a campus counselor for personalized support, especially given your current wellness state.`

  const resources = [
    { icon: Lightbulb, title: "Daily Breathing Exercise", desc: "5-min guided technique", link: "#" },
    { icon: Phone, title: "Campus Counseling", desc: "Free mental health support", link: "#" },
    { icon: CheckCircle, title: "Sleep Improvement Guide", desc: "Evidence-based tips", link: "#" },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      <Header user={user} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Score Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className={`${bgColor || categoryBgColor} rounded-2xl border-2 border-${categoryDetails?.color || "green"}-200 p-8 mb-8`}
        >
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">Mental Health Assessment Results</h1>
              <p className="text-slate-600">Completed on {new Date(assessment.timestamp).toLocaleDateString()}</p>
            </div>
            <div className="text-4xl">{categoryIcon}</div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/60 rounded-lg p-6 backdrop-blur">
              <p className="text-slate-600 text-sm font-medium mb-2">Wellness Score</p>
              <div className="text-4xl font-bold text-slate-900">{score}</div>
              <p className="text-xs text-slate-500 mt-2">out of 50</p>
            </div>

            <div className="bg-white/60 rounded-lg p-6 backdrop-blur">
              <p className="text-slate-600 text-sm font-medium mb-2">Mental Health Level</p>
              <div className={`text-xl font-bold ${categoryColor} inline-block`}>{displayCategory}</div>
              <p className="text-xs text-slate-600 mt-2">{categoryDetails?.description || "Your wellness status"}</p>
            </div>

            <div className="bg-white/60 rounded-lg p-6 backdrop-blur">
              <p className="text-slate-600 text-sm font-medium mb-2">Recommendation</p>
              <p className="text-slate-900 font-semibold text-sm">
                {displayCategory === "SEVERE CONCERN"
                  ? "🔴 Seek professional help"
                  : displayCategory === "SIGNIFICANT CONCERN"
                    ? "🟠 Consider therapy"
                    : displayCategory === "MODERATE CONCERN"
                      ? "🟡 Build support network"
                      : displayCategory === "GOOD"
                        ? "🟢 Maintain routines"
                        : "⭐ Thriving well"}
              </p>
            </div>
          </div>
        </motion.div>

        {/* AI Insights */}
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6 mb-8">
          {/* Category Recommendations */}
          {categoryDetails && (
            <motion.div variants={itemVariants} className="card p-6 bg-gradient-to-br from-purple-50 to-blue-50 border-2 border-purple-200">
              <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-purple-600" />
                Personalized Recommendations for {categoryDetails.level}
              </h3>
              <p className="text-sm text-slate-600 mb-4">{categoryDetails.description}</p>
              <ul className="space-y-2">
                {categoryDetails.recommendations.map((rec, idx) => (
                  <li key={idx} className="flex gap-3 text-slate-700 text-sm">
                    <span className="text-purple-600 font-bold flex-shrink-0">✓</span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}

          <motion.div variants={itemVariants} className="card p-6">
            <div
              onClick={() => setExpandedAI(!expandedAI)}
              className="flex items-start justify-between cursor-pointer group"
            >
              <div className="flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-slate-900 group-hover:text-blue-600 transition">
                    AI-Generated Insights
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">Personalized analysis of your wellness assessment</p>
                </div>
              </div>
              <motion.div animate={{ rotate: expandedAI ? 180 : 0 }} transition={{ duration: 0.2 }}>
                <ChevronDown className="w-5 h-5 text-slate-400" />
              </motion.div>
            </div>

            {expandedAI && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                transition={{ duration: 0.3 }}
                className="mt-4 pt-4 border-t border-slate-200"
              >
                <p className="text-slate-600 whitespace-pre-line text-sm leading-relaxed">{aiInsight}</p>
              </motion.div>
            )}
          </motion.div>

          {/* Recommendations */}
          <motion.div variants={itemVariants} className="card p-6">
            <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-blue-600" />
              Top Recommendations
            </h3>
            <ul className="space-y-3">
              {recommendations.map((rec, idx) => (
                <li key={idx} className="flex gap-3 text-slate-700 text-sm">
                  <span className="text-blue-600 font-bold flex-shrink-0">{idx + 1}.</span>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div variants={itemVariants} className="card p-6">
            <h3 className="font-semibold text-slate-900 mb-4">Helpful Resources</h3>
            <div className="grid sm:grid-cols-3 gap-4">
              {resources.map((res, idx) => {
                const Icon = res.icon
                return (
                  <a
                    key={idx}
                    href={res.link}
                    className="p-4 rounded-lg bg-slate-50 hover:bg-slate-100 transition border border-slate-200"
                  >
                    <Icon className="w-5 h-5 text-blue-600 mb-2" />
                    <h4 className="font-medium text-slate-900 text-sm mb-1">{res.title}</h4>
                    <p className="text-xs text-slate-600">{res.desc}</p>
                  </a>
                )
              })}
            </div>
          </motion.div>

          {/* Action Plan */}
          {score < 30 && (
            <motion.div variants={itemVariants} className="card p-6 border-2 border-red-200 bg-red-50">
              <div className="flex gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">Immediate Action Recommended</h3>
                  <p className="text-sm text-slate-700 mb-4">
                    Your assessment indicates significant wellness concerns. We recommend:
                  </p>
                  <ol className="text-sm text-slate-700 space-y-2 list-decimal list-inside">
                    <li>Contact your campus counselor within the next 24-48 hours</li>
                    <li>Reach out to a trusted friend, family member, or mentor</li>
                    <li>
                      If you're in crisis, contact the emergency hotline: <strong>988</strong>
                    </li>
                  </ol>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="grid sm:grid-cols-2 gap-4 mb-8"
        >
          <button onClick={handleExportPDF} className="btn-secondary flex items-center justify-center gap-2 py-3">
            <Download className="w-4 h-4" />
            Export as PDF
          </button>
          <button onClick={handleShare} className="btn-secondary flex items-center justify-center gap-2 py-3">
            <Share2 className="w-4 h-4" />
            Share with Counselor
          </button>
        </motion.div>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex gap-4"
        >
          <Link href="/dashboard" className="btn-ghost flex items-center gap-2">
            <Home className="w-4 h-4" />
            Back to Dashboard
          </Link>
          <Link href="/assessment" className="btn-primary flex items-center gap-2">
            Take Another Assessment
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
