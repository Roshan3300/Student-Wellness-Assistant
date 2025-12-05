"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import WellnessCoach from "@/components/WellnessCoach"

export default function WellnessCoacHandler() {
  const router = useRouter()

  useEffect(() => {
    const user = localStorage.getItem("user")
    if (!user) {
      router.push("/login")
    }
  }, [router])

  return <WellnessCoach />
}
