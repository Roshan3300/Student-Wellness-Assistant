import { type NextRequest, NextResponse } from "next/server"

const GEMINI_API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY || ""
const GEMINI_ENDPOINT = "https://generativelanguage.googleapis.com/v1/models/gemini-2.0-flash-lite:generateContent"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, duration, intensity, exerciseType, calories, notes } = body

    if (!duration || !intensity) {
      return NextResponse.json(
        { error: "Duration and intensity are required" },
        { status: 400 }
      )
    }

    if (!GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "AI service not configured" },
        { status: 500 }
      )
    }

    // Generate AI feedback and recommendations
    const feedbackPrompt = `Provide health feedback on this physical activity:

Exercise Type: ${exerciseType || "General exercise"}
Duration: ${duration} minutes
Intensity: ${intensity}/10
Calories Burned: ${calories || "Not recorded"}
Notes: ${notes || "None"}

Please provide:
1. Activity Assessment: Is this a good workout? How does it compare to daily recommendations?
2. Effectiveness: How does this intensity level impact fitness goals?
3. Health Benefits: What are the specific benefits of this activity?
4. Recommendations: How to optimize similar workouts in the future
5. Recovery Tips: What should they do after this exercise?

Keep response encouraging and motivating.`

    const response = await fetch(GEMINI_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": GEMINI_API_KEY,
      },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [
              {
                text: feedbackPrompt,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.8,
          topP: 0.9,
          maxOutputTokens: 500,
        },
      }),
    })

    if (!response.ok) {
      const error = await response.json()
      console.error("Gemini API error:", error)
      return NextResponse.json(
        { error: "Failed to analyze activity" },
        { status: 500 }
      )
    }

    const data = await response.json()
    const feedback = data.candidates?.[0]?.content?.parts?.[0]?.text

    if (!feedback) {
      return NextResponse.json(
        { error: "No feedback generated" },
        { status: 500 }
      )
    }

    // Calculate effort score
    const effortScore = (intensity * duration) / 10

    return NextResponse.json({
      success: true,
      feedback,
      data: {
        exerciseType: exerciseType || "Exercise",
        duration,
        intensity,
        calories: calories || (effortScore * 5).toFixed(0),
        effortScore: effortScore.toFixed(1),
        notes,
      },
      timestamp: new Date().toISOString(),
      userId,
    })
  } catch (error: any) {
    console.error("Activity tracking error:", error)
    return NextResponse.json(
      { error: error.message || "Activity tracking failed" },
      { status: 500 }
    )
  }
}
