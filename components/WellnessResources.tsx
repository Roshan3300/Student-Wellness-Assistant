"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertCircle, Heart, MessageSquare, BookOpen, Activity } from "lucide-react"
import { motion } from "framer-motion"

interface WellnessTip {
  title: string
  description: string
  icon: any
  category: "mental" | "physical" | "social"
}

export default function WellnessResources() {
  const [selectedCategory, setSelectedCategory] = useState<"all" | "mental" | "physical" | "social">(
    "all"
  )

  const wellnessTips: WellnessTip[] = [
    {
      title: "Deep Breathing Exercise",
      description: "Try the 4-7-8 breathing: Inhale for 4, hold for 7, exhale for 8. Repeat 4 times.",
      icon: Activity,
      category: "mental",
    },
    {
      title: "Morning Routine",
      description:
        "Start your day with 10 minutes of stretching, hydration, and positive affirmations.",
      icon: Heart,
      category: "physical",
    },
    {
      title: "Social Connection",
      description: "Reach out to a friend or family member. A 5-minute call can boost mood significantly.",
      icon: MessageSquare,
      category: "social",
    },
    {
      title: "Sleep Hygiene",
      description: "Maintain consistent sleep schedule. Aim for 7-9 hours. No screens 30 mins before bed.",
      icon: BookOpen,
      category: "physical",
    },
    {
      title: "Journaling",
      description: "Write down your thoughts and feelings. It helps process emotions and track patterns.",
      icon: BookOpen,
      category: "mental",
    },
    {
      title: "Physical Activity",
      description:
        "Even a 20-minute walk can reduce anxiety and improve mood. Exercise releases endorphins.",
      icon: Activity,
      category: "physical",
    },
  ]

  const filteredTips =
    selectedCategory === "all" ? wellnessTips : wellnessTips.filter((t) => t.category === selectedCategory)

  const crisisResources = [
    {
      name: "National Crisis Hotline",
      number: "988",
      available: "24/7",
      description: "Free, confidential support",
    },
    {
      name: "Crisis Text Line",
      number: "Text HOME to 741741",
      available: "24/7",
      description: "Text-based crisis support",
    },
    {
      name: "International Association for Suicide Prevention",
      number: "https://www.iasp.info/resources/Crisis_Centres/",
      available: "Global",
      description: "Find help in your country",
    },
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Crisis Resources */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
        <div className="flex items-center gap-2 mb-4">
          <AlertCircle className="w-6 h-6 text-red-600" />
          <h2 className="text-2xl font-bold text-slate-900">Crisis Support Resources</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {crisisResources.map((resource, idx) => (
            <Card key={idx} className="p-6 border-red-200 bg-red-50">
              <h3 className="font-semibold text-slate-900 mb-2">{resource.name}</h3>
              <p className="text-red-600 font-bold text-lg mb-2">{resource.number}</p>
              <p className="text-sm text-slate-600 mb-2">{resource.description}</p>
              <p className="text-xs text-slate-500">Available: {resource.available}</p>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* Wellness Tips */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Daily Wellness Tips</h2>

        {/* Category Filter */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {["all", "mental", "physical", "social"].map((cat) => (
            <Button
              key={cat}
              onClick={() => setSelectedCategory(cat as any)}
              variant={selectedCategory === cat ? "default" : "outline"}
              className="capitalize"
            >
              {cat === "all" ? "All Tips" : cat}
            </Button>
          ))}
        </div>

        {/* Tips Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTips.map((tip, idx) => {
            const Icon = tip.icon
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="p-5 h-full hover:shadow-lg transition group cursor-pointer">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-blue-100 text-blue-600 group-hover:bg-blue-200 transition">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-semibold text-slate-900">{tip.title}</h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{tip.description}</p>
                  <div className="mt-4">
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        tip.category === "mental"
                          ? "bg-purple-100 text-purple-700"
                          : tip.category === "physical"
                            ? "bg-green-100 text-green-700"
                            : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {tip.category}
                    </span>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
