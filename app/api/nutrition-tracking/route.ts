import { type NextRequest, NextResponse } from "next/server"

const GEMINI_API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY || ""
const GEMINI_ENDPOINT = "https://generativelanguage.googleapis.com/v1/models/gemini-2.0-flash-lite:generateContent"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, meals, hydration, mealTiming, notes, restrictions } = body

    if (!meals || meals.length === 0) {
      return NextResponse.json(
        { error: "At least one meal is required" },
        { status: 400 }
      )
    }

    if (!GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "AI service not configured" },
        { status: 500 }
      )
    }

    // Generate AI nutrition analysis
    const analysisPrompt = `Analyze this daily nutrition and provide health recommendations:

Meals logged:
${meals.map((m: any) => `- ${m.mealType}: ${m.description}`).join("\n")}

Daily Water Intake: ${hydration} glasses
Meal Timing: ${mealTiming || "Not specified"}
Dietary Restrictions: ${restrictions?.join(", ") || "None"}
Additional Notes: ${notes || "None"}

Please provide:
1. Nutrition Assessment: Is this balanced? Are key nutrients present?
2. Health Score: Rate the overall nutrition quality 1-10 with explanation
3. Improvement Areas: What's missing or excessive in their diet?
4. Specific Recommendations: 3 concrete ways to improve nutrition
5. Hydration & Timing: Is water intake and meal timing optimal?
6. Meal Ideas: Suggest 2 healthy meal ideas that fit their restrictions

Keep response practical and encouraging.`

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
          maxOutputTokens: 600,
        },
      }),
    })

    if (!response.ok) {
      const error = await response.json()
      console.error("Gemini API error:", error)
      return NextResponse.json(
        { error: "Failed to analyze nutrition" },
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

    // Calculate nutrition score
    const nutritionScore = Math.min(10, (meals.length * 2 + Math.min(hydration, 8)))

    return NextResponse.json({
      success: true,
      analysis,
      data: {
        mealsLogged: meals.length,
        hydration,
        mealTiming,
        nutritionScore: nutritionScore.toFixed(1),
        restrictions,
      },
      timestamp: new Date().toISOString(),
      userId,
    })
  } catch (error: any) {
    console.error("Nutrition tracking error:", error)
    return NextResponse.json(
      { error: error.message || "Nutrition tracking failed" },
      { status: 500 }
    )
  }
}
