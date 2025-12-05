"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Header from "@/components/Header"
import SleepTracker from "@/components/SleepTracker"
import ActivityTracker from "@/components/ActivityTracker"
import NutritionTracker from "@/components/NutritionTracker"
import StressTracker from "@/components/StressTracker"
import { Moon, Activity, Apple, AlertTriangle } from "lucide-react"
import { motion } from "framer-motion"

export default function WellnessTracking() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }
    setUser(JSON.parse(userData))
  }, [router])

  if (!user) return null

  return (
    <div className="min-h-screen bg-slate-50">
      <Header user={user} />

      <div className="max-w-6xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            Complete Wellness Tracking
          </h1>
          <p className="text-slate-600">
            Monitor all aspects of your health with AI-powered insights
          </p>
        </motion.div>

        <Tabs defaultValue="sleep" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="sleep" className="flex items-center gap-2">
              <Moon className="w-4 h-4" />
              <span className="hidden sm:inline">Sleep</span>
            </TabsTrigger>
            <TabsTrigger value="activity" className="flex items-center gap-2">
              <Activity className="w-4 h-4" />
              <span className="hidden sm:inline">Activity</span>
            </TabsTrigger>
            <TabsTrigger value="nutrition" className="flex items-center gap-2">
              <Apple className="w-4 h-4" />
              <span className="hidden sm:inline">Nutrition</span>
            </TabsTrigger>
            <TabsTrigger value="stress" className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              <span className="hidden sm:inline">Stress</span>
            </TabsTrigger>
          </TabsList>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <TabsContent value="sleep">
              <SleepTracker />
            </TabsContent>

            <TabsContent value="activity">
              <ActivityTracker />
            </TabsContent>

            <TabsContent value="nutrition">
              <NutritionTracker />
            </TabsContent>

            <TabsContent value="stress">
              <StressTracker />
            </TabsContent>
          </motion.div>
        </Tabs>

        {/* Wellness Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          <div className="bg-white p-4 rounded-lg border border-blue-200">
            <Moon className="w-6 h-6 text-blue-600 mb-2" />
            <h3 className="font-semibold text-slate-900 mb-1">Sleep Goal</h3>
            <p className="text-sm text-slate-600">7-9 hours daily</p>
          </div>
          <div className="bg-white p-4 rounded-lg border border-orange-200">
            <Activity className="w-6 h-6 text-orange-600 mb-2" />
            <h3 className="font-semibold text-slate-900 mb-1">Activity Goal</h3>
            <p className="text-sm text-slate-600">30 min/day exercise</p>
          </div>
          <div className="bg-white p-4 rounded-lg border border-green-200">
            <Apple className="w-6 h-6 text-green-600 mb-2" />
            <h3 className="font-semibold text-slate-900 mb-1">Nutrition Goal</h3>
            <p className="text-sm text-slate-600">8+ glasses of water</p>
          </div>
          <div className="bg-white p-4 rounded-lg border border-red-200">
            <AlertTriangle className="w-6 h-6 text-red-600 mb-2" />
            <h3 className="font-semibold text-slate-900 mb-1">Stress Goal</h3>
            <p className="text-sm text-slate-600">Keep below 6/10</p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
