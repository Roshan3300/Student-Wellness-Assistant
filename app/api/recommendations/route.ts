import { type NextRequest, NextResponse } from "next/server"

const GEMINI_API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY || ""
const GEMINI_ENDPOINT = "https://generativelanguage.googleapis.com/v1/models/gemini-2.0-flash-lite:generateContent"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, assessmentScore, moodData, userProfile, previousRecommendations } = body

    if (!assessmentScore && !moodData) {
      return NextResponse.json(
        { error: "Assessment score or mood data is required" },
        { status: 400 }
      )
    }

    if (!GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "AI service not configured" },
        { status: 500 }
      )
    }

    const recommendationPrompt = `Based on the user's wellness profile, generate personalized recommendations:

User Profile:
- Assessment Score: ${assessmentScore || "Not available"}
- Recent Mood: ${moodData?.recentMood || "Not specified"}
- Stress Level: ${moodData?.stressLevel || "Unknown"}
- Sleep Quality: ${moodData?.sleep || "Unknown"}
- User Type: ${userProfile?.type || "Student"}
- Previous Recommendations: ${previousRecommendations?.join(", ") || "None yet"}

Please provide:
1. Three specific wellness activities tailored to their needs
2. Recommended frequency for each activity
3. Quick wins they can implement today
4. Resources or tools that would help
5. Areas to focus on based on their assessment

Format as actionable, encouraging recommendations that feel personal and achievable.`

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
                text: recommendationPrompt,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.8,
          topP: 0.9,
          maxOutputTokens: 600,
        },
      }),
    })

    if (!response.ok) {
      const error = await response.json()
      console.error("Gemini API error:", error)
      return NextResponse.json(
        { error: "Failed to generate recommendations" },
        { status: 500 }
      )
    }

    const data = await response.json()
    const recommendations = data.candidates?.[0]?.content?.parts?.[0]?.text

    if (!recommendations) {
      return NextResponse.json(
        { error: "No recommendations generated" },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      recommendations,
      generatedAt: new Date().toISOString(),
      userId,
    })
  } catch (error: any) {
    console.error("Recommendations error:", error)
    return NextResponse.json(
      { error: error.message || "Recommendation generation failed" },
      { status: 500 }
    )
  }
}
