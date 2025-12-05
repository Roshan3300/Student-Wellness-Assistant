"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Heart, Brain, CheckCircle, Menu, X, MessageSquare, TrendingUp, Gauge } from "lucide-react"
import Header from "@/components/Header"
import QuickActionCard from "@/components/QuickActionCard"
import MoodChart from "@/components/MoodChart"
import RecentAssessment from "@/components/RecentAssessment"

export default function Dashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [todayMood, setTodayMood] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }
    setUser(JSON.parse(userData))
    setLoading(false)
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600">Loading your wellness dashboard...</p>
        </div>
      </div>
    )
  }

  if (!user) return null

  const quickActions = [
    {
      icon: Heart,
      title: "Take Assessment",
      desc: "Complete a 10-minute wellness check",
      href: "/assessment",
      color: "from-red-50 to-pink-50",
      iconColor: "text-red-600",
    },
    {
      icon: Gauge,
      title: "Wellness Tracking",
      desc: "Track sleep, activity, nutrition & stress",
      href: "/wellness-tracking",
      color: "from-emerald-50 to-teal-50",
      iconColor: "text-emerald-600",
    },
    {
      icon: MessageSquare,
      title: "Wellness Coach",
      desc: "AI-guided mental health support",
      href: "/wellness-coach",
      color: "from-blue-50 to-cyan-50",
      iconColor: "text-blue-600",
    },
    {
      icon: Brain,
      title: "Journal & Reflect",
      desc: "Guided journaling with AI insights",
      href: "/journal",
      color: "from-purple-50 to-pink-50",
      iconColor: "text-purple-600",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header user={user} />

      {/* Sidebar toggle for mobile */}
      <div className="md:hidden fixed bottom-6 right-6 z-30">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="w-14 h-14 rounded-full bg-blue-600 text-white shadow-lg flex items-center justify-center hover:bg-blue-700 transition"
        >
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome section */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
            Welcome back, {user.name?.split(" ")[0]}! 👋
          </h1>
          <p className="text-slate-600">
            Your wellness dashboard •{" "}
            {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
          </p>
        </motion.div>

        {/* Main grid */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Left column - Today's mood & recent assessment */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-2 space-y-6"
          >
            {/* Today's Mood */}
            <motion.div variants={itemVariants} className="card p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">Today's Mood</h2>
                  <p className="text-sm text-slate-600 mt-1">How are you feeling right now?</p>
                </div>
                <Heart className="w-6 h-6 text-blue-600" />
              </div>

              <div className="grid grid-cols-5 gap-3">
                {["😢", "😟", "😐", "🙂", "😄"].map((emoji, idx) => (
                  <motion.button
                    key={idx}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setTodayMood(idx)}
                    className={`py-4 rounded-lg text-2xl transition-all ${
                      todayMood === idx
                        ? "bg-blue-100 ring-2 ring-blue-500 scale-110"
                        : "bg-slate-100 hover:bg-slate-200"
                    }`}
                  >
                    {emoji}
                  </motion.button>
                ))}
              </div>

              {todayMood !== null && (
                <p className="text-sm text-slate-600 mt-4">
                  Thank you for sharing. Remember, it's okay to feel this way. Consider taking an assessment to get
                  personalized recommendations.
                </p>
              )}
            </motion.div>

            {/* Recent Assessment */}
            <motion.div variants={itemVariants}>
              <RecentAssessment />
            </motion.div>
          </motion.div>

          {/* Right column - Quick stats */}
          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
            {/* Stats */}
            <motion.div variants={itemVariants} className="card p-6">
              <h3 className="font-semibold text-slate-900 mb-4">Quick Stats</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600 text-sm">Assessments this month</span>
                  <span className="text-2xl font-bold text-blue-600">3</span>
                </div>
                <div className="w-full h-1 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full w-3/4 bg-blue-600 rounded-full" />
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                  <span className="text-slate-600 text-sm">Streak</span>
                  <span className="text-2xl font-bold text-amber-600">7 days</span>
                </div>
                <p className="text-xs text-slate-500">Keep up the consistency! 🔥</p>
              </div>
            </motion.div>

            {/* Action reminder */}
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl border border-cyan-200 p-6"
            >
              <CheckCircle className="w-8 h-8 text-cyan-600 mb-3" />
              <h3 className="font-semibold text-slate-900 mb-2">Next Steps</h3>
              <ul className="text-sm text-slate-600 space-y-2">
                <li>✓ Update your mood daily</li>
                <li>○ Complete weekly assessment</li>
                <li>○ Review recommendations</li>
              </ul>
            </motion.div>
          </motion.div>
        </div>

        {/* Quick actions grid */}
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="mb-8">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">Quick Actions</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, idx) => (
              <motion.div key={idx} variants={itemVariants}>
                <QuickActionCard {...action} />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Wellness trends */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          id="trends"
          className="mb-8"
        >
          <MoodChart />
        </motion.div>

        {/* Resources */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="card p-6"
        >
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Helpful Resources</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: "Breathing Techniques", desc: "5-min guided exercises" },
              { title: "Sleep Hygiene Guide", desc: "Better sleep habits" },
              { title: "Campus Services", desc: "Connect with counselors" },
            ].map((res, idx) => (
              <button key={idx} className="p-4 rounded-lg bg-slate-50 hover:bg-slate-100 transition text-left">
                <h4 className="font-medium text-slate-900 text-sm mb-1">{res.title}</h4>
                <p className="text-xs text-slate-600">{res.desc}</p>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
