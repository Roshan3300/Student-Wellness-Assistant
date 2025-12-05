"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import JournalAssistant from "@/components/JournalAssistant"

export default function JournalPage() {
  const router = useRouter()

  useEffect(() => {
    const user = localStorage.getItem("user")
    if (!user) {
      router.push("/login")
    }
  }, [router])

  return <JournalAssistant />
}
