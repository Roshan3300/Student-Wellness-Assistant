import { type NextRequest, NextResponse } from "next/server"

const GEMINI_API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY || ""
const GEMINI_ENDPOINT = "https://generativelanguage.googleapis.com/v1/models/gemini-2.0-flash-lite:generateContent"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, stressLevel, stressors, copingStrategies, physicalSymptoms, notes } = body

    if (stressLevel === undefined) {
      return NextResponse.json(
        { error: "Stress level is required" },
        { status: 400 }
      )
    }

    if (!GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "AI service not configured" },
        { status: 500 }
      )
    }

    // Generate AI stress analysis
    const analysisPrompt = `Analyze this stress data and provide coping strategies:

Current Stress Level: ${stressLevel}/10
Identified Stressors: ${stressors?.join(", ") || "Not specified"}
Current Coping Strategies: ${copingStrategies?.join(", ") || "None"}
Physical Symptoms: ${physicalSymptoms?.join(", ") || "None"}
Additional Notes: ${notes || "None"}

Please provide:
1. Stress Assessment: What does level ${stressLevel}/10 mean for their health?
2. Trigger Analysis: What might be causing this stress level?
3. Symptom Correlation: How do their physical symptoms relate to stress?
4. Current Coping: Are their strategies effective? Why or why not?
5. New Coping Strategies: 4 evidence-based techniques to manage this stress
6. Immediate Relief: What can they do in the next 5 minutes?
7. Long-term: How to prevent this stress level from recurring?

Keep response validating and practical.`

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
          maxOutputTokens: 700,
        },
      }),
    })

    if (!response.ok) {
      const error = await response.json()
      console.error("Gemini API error:", error)
      return NextResponse.json(
        { error: "Failed to analyze stress" },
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

    // Determine stress category
    let category = "moderate"
    if (stressLevel <= 3) category = "low"
    else if (stressLevel >= 8) category = "high"

    return NextResponse.json({
      success: true,
      analysis,
      data: {
        stressLevel,
        category,
        stressors: stressors || [],
        copingStrategies: copingStrategies || [],
        physicalSymptoms: physicalSymptoms || [],
      },
      timestamp: new Date().toISOString(),
      userId,
    })
  } catch (error: any) {
    console.error("Stress tracking error:", error)
    return NextResponse.json(
      { error: error.message || "Stress tracking failed" },
      { status: 500 }
    )
  }
}
