"use client"

import Link from "next/link"
import { Heart, Brain, TrendingUp, CheckCircle } from "lucide-react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"

export default function Home() {
  const router = useRouter()
  const isLoggedIn = false // Mock - check localStorage or context in production

  const features = [
    {
      icon: Heart,
      title: "Wellness Tracking",
      desc: "Monitor your mental & emotional health with scientific assessments",
    },
    {
      icon: Brain,
      title: "AI Insights",
      desc: "Get personalized recommendations powered by AI",
    },
    {
      icon: TrendingUp,
      title: "Trend Analysis",
      desc: "Visualize your wellness journey over time",
    },
    {
      icon: CheckCircle,
      title: "Actionable Plans",
      desc: "Receive tailored self-care and coping strategies",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg text-slate-900">MindWell</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/#features" className="text-slate-600 hover:text-slate-900 transition">
              Features
            </Link>
            <Link href="/#about" className="text-slate-600 hover:text-slate-900 transition">
              About
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login" className="btn-ghost text-sm">
              Sign In
            </Link>
            <button onClick={() => router.push("/login?mode=signup")} className="btn-primary text-sm">
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 text-balance">
            Your Personal
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              {" "}
              Wellness Assistant
            </span>
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto text-balance">
            Track your mental health, get AI-powered insights, and build sustainable wellness habits. Designed for
            students, by those who care.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => router.push("/login?mode=signup")} className="btn-primary text-lg px-8 py-3">
              Start Free Assessment
            </button>
            <Link href="/login" className="btn-secondary text-lg px-8 py-3">
              Sign In
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-900 mb-12">
            Everything You Need to Thrive
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => {
              const Icon = feature.icon
              return (
                <motion.div key={idx} variants={itemVariants} className="card p-6">
                  <Icon className="w-8 h-8 text-blue-600 mb-4" />
                  <h3 className="font-semibold text-lg text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-slate-600 text-sm">{feature.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl p-12 text-center text-white"
        >
          <h2 className="text-3xl font-bold mb-4">Ready to prioritize your wellness?</h2>
          <p className="mb-6 text-blue-100 max-w-lg mx-auto">
            Join thousands of students taking control of their mental health with MindWell.
          </p>
          <button
            onClick={() => router.push("/login?mode=signup")}
            className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors"
          >
            Get Started Now
          </button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-slate-900">MindWell</span>
            </div>
            <p className="text-slate-600 text-sm">© 2025 MindWell. Designed with care for student wellness.</p>
            <div className="flex gap-6">
              <a href="#" className="text-slate-600 hover:text-slate-900 text-sm transition">
                Privacy
              </a>
              <a href="#" className="text-slate-600 hover:text-slate-900 text-sm transition">
                Terms
              </a>
              <a href="#" className="text-slate-600 hover:text-slate-900 text-sm transition">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
