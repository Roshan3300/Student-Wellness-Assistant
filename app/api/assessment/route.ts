import { type NextRequest, NextResponse } from "next/server"
import { calculateScore } from "@/lib/utils"
import { supabaseClient } from "@/lib/supabase"

const GEMINI_API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY || ""

interface MentalHealthCategory {
  level: string
  icon: string
  color: string
  description: string
  recommendations: string[]
}

const getMentalHealthCategory = (score: number): MentalHealthCategory => {
  if (score <= 15) {
    return {
      level: "EXCELLENT",
      icon: "🌟",
      color: "emerald",
      description: "Your mental health is thriving! You're managing well.",
      recommendations: [
        "Continue your healthy routines",
        "Share your strategies with friends",
        "Practice preventive self-care",
      ],
    }
  } else if (score <= 25) {
    return {
      level: "GOOD",
      icon: "😊",
      color: "blue",
      description: "You're doing well with minor areas to improve.",
      recommendations: [
        "Maintain your current coping strategies",
        "Work on one area for improvement",
        "Consider mindfulness practices",
      ],
    }
  } else if (score <= 35) {
    return {
      level: "MODERATE CONCERN",
      icon: "😐",
      color: "amber",
      description: "Some stress or challenges detected. Consider support.",
      recommendations: [
        "Seek support from trusted people",
        "Try stress-management techniques",
        "Consider professional guidance",
        "Increase physical activity",
      ],
    }
  } else if (score <= 45) {
    return {
      level: "SIGNIFICANT CONCERN",
      icon: "😟",
      color: "orange",
      description: "Notable stress or challenges. Professional help recommended.",
      recommendations: [
        "Talk to a counselor or therapist",
        "Build a strong support network",
        "Practice daily stress-relief activities",
        "Establish healthy sleep schedule",
        "Limit negative influences",
      ],
    }
  } else {
    return {
      level: "SEVERE CONCERN",
      icon: "🔴",
      color: "red",
      description: "Serious mental health concerns. Seek professional help immediately.",
      recommendations: [
        "Contact a mental health professional urgently",
        "Reach out to crisis support services",
        "Talk to someone you trust",
        "Avoid isolation",
        "Take immediate self-care action",
      ],
    }
  }
}

const generateAIAnalysis = async (score: number, answers: number[], category: MentalHealthCategory) => {
  try {
    const prompt = `
You are a compassionate mental health advisor. Based on this wellness assessment:
- Overall Score: ${score}/50
- Mental Health Level: ${category.level}
- Answers: ${answers.join(", ")}

Provide:
1. A brief personalized insight (2-3 sentences)
2. One specific immediate action they can take today
3. One long-term wellness goal

Be encouraging and supportive. Keep response under 300 characters total.
    `

    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-lite:generateContent", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": GEMINI_API_KEY,
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 150,
        },
      }),
    })

    const data = await response.json()
    const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text || ""
    return aiText
  } catch (error) {
    console.error("AI analysis error:", error)
    return ""
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, answers, timestamp } = body

    if (!answers || answers.length !== 10) {
      return NextResponse.json({ error: "Invalid assessment data" }, { status: 400 })
    }

    // Calculate score
    const { score, category: scoreCategory } = calculateScore(answers)
    const mentalHealthCategory = getMentalHealthCategory(score)

    // Generate AI analysis
    const aiAnalysis = await generateAIAnalysis(score, answers, mentalHealthCategory)

    // Save to Supabase (optional)
    try {
      await supabaseClient.from("assessments").insert({
        user_id: userId,
        score,
        category: mentalHealthCategory.level,
        answers,
      })
    } catch (dbError) {
      console.error("Database error:", dbError)
      // Continue even if DB fails
    }

    return NextResponse.json({
      success: true,
      assessment: {
        userId,
        score,
        category: mentalHealthCategory.level,
        categoryDetails: mentalHealthCategory,
        answers,
        timestamp,
        aiAnalysis,
        createdAt: new Date().toISOString(),
      },
    })
  } catch (error) {
    console.error("Assessment error:", error)
    return NextResponse.json({ error: "Assessment submission failed" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  const userId = request.nextUrl.searchParams.get("userId")

  if (!userId) {
    return NextResponse.json({ error: "User ID required" }, { status: 400 })
  }

  // Mock: Fetch from database
  const mockAssessments = [
    {
      id: "1",
      userId,
      score: 42,
      category: "MILD CONCERN",
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      answers: [1, 5, 4, 4, 2, 4, 2, 4, 2, 5],
    },
  ]

  return NextResponse.json({
    success: true,
    assessments: mockAssessments,
  })
}
