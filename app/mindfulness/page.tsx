"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import MindfulnessGuide from "@/components/MindfulnessGuide"

export default function MindfulnessPage() {
  const router = useRouter()

  useEffect(() => {
    const user = localStorage.getItem("user")
    if (!user) {
      router.push("/login")
    }
  }, [router])

  return <MindfulnessGuide />
}
