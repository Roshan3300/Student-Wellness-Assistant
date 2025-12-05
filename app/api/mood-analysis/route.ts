import { type NextRequest, NextResponse } from "next/server"

const GEMINI_API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY || ""
const GEMINI_ENDPOINT = "https://generativelanguage.googleapis.com/v1/models/gemini-2.0-flash-lite:generateContent"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { moods, assessmentScores, userHistory } = body

    if (!moods || moods.length === 0) {
      return NextResponse.json(
        { error: "Mood data is required" },
        { status: 400 }
      )
    }

    if (!GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "AI service not configured" },
        { status: 500 }
      )
    }

    const analysisPrompt = `Analyze the following mood data and assessment scores to provide insights:

Mood History: ${moods.map((m: any) => `${m.date}: ${m.mood} (intensity: ${m.intensity}/10)`).join(", ")}
Recent Assessment Score: ${assessmentScores?.latestScore || "N/A"}
User History Context: ${userHistory || "New user"}

Provide:
1. Pattern Analysis: What patterns do you notice in the mood data?
2. Trends: Is the user's mental health improving or declining?
3. Triggers: What might be contributing to mood changes?
4. Insights: Key observations about their wellness journey
5. Predictions: Based on patterns, what might help maintain or improve their mood?

Format your response as a clear, supportive analysis that helps the user understand their mental health patterns.`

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
                text: analysisPrompt,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.7,
          topP: 0.9,
          maxOutputTokens: 800,
        },
      }),
    })

    if (!response.ok) {
      const error = await response.json()
      console.error("Gemini API error:", error)
      return NextResponse.json(
        { error: "Failed to analyze mood patterns" },
        { status: 500 }
      )
    }

    const data = await response.json()
    const analysis = data.candidates?.[0]?.content?.parts?.[0]?.text

    if (!analysis) {
      return NextResponse.json(
        { error: "No analysis generated" },
        { status: 500 }
      )
    }

    // Extract sentiment from mood data
    const moodValues = moods.map((m: any) => m.intensity || 5)
    const avgMood = moodValues.reduce((a: number, b: number) => a + b, 0) / moodValues.length
    const trend = moodValues.length > 1 && moodValues[moodValues.length - 1] > moodValues[0] ? "improving" : "declining"

    return NextResponse.json({
      success: true,
      analysis,
      metrics: {
        averageMood: parseFloat(avgMood.toFixed(2)),
        trend,
        dataPoints: moods.length,
      },
      timestamp: new Date().toISOString(),
    })
  } catch (error: any) {
    console.error("Mood analysis error:", error)
    return NextResponse.json(
      { error: error.message || "Mood analysis failed" },
      { status: 500 }
    )
  }
}
