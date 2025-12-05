import { type NextRequest, NextResponse } from "next/server"

const GEMINI_API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY || ""
const GEMINI_ENDPOINT = "https://generativelanguage.googleapis.com/v1/models/gemini-2.0-flash-lite:generateContent"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, hoursSlept, quality, notes, bedTime, wakeTime } = body

    if (hoursSlept === undefined || quality === undefined) {
      return NextResponse.json(
        { error: "Sleep hours and quality rating are required" },
        { status: 400 }
      )
    }

    if (!GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "AI service not configured" },
        { status: 500 }
      )
    }

    // Generate AI analysis and recommendations
    const analysisPrompt = `Analyze this sleep data and provide health insights:

Sleep Hours: ${hoursSlept}
Quality: ${quality}/10
Bed Time: ${bedTime || "Not recorded"}
Wake Time: ${wakeTime || "Not recorded"}
Additional Notes: ${notes || "None"}

Please provide:
1. Sleep Assessment: Is this healthy? How does it compare to recommended 7-9 hours?
2. Quality Insights: What might ${quality}/10 quality indicate?
3. Impact Analysis: How might this affect their mood, productivity, and health?
4. Recommendations: 3 specific ways to improve sleep tonight
5. Pattern Advice: If tracking regularly, what patterns should they watch for?

Keep response supportive and actionable.`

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
        { error: "Failed to analyze sleep data" },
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

    // Determine health status
    let status = "good"
    if (hoursSlept < 5 || hoursSlept > 10) status = "poor"
    else if (hoursSlept < 6.5 || hoursSlept > 9) status = "fair"

    return NextResponse.json({
      success: true,
      analysis,
      data: {
        hoursSlept,
        quality,
        status,
        notes,
      },
      timestamp: new Date().toISOString(),
      userId,
    })
  } catch (error: any) {
    console.error("Sleep tracking error:", error)
    return NextResponse.json(
      { error: error.message || "Sleep tracking failed" },
      { status: 500 }
    )
  }
}
