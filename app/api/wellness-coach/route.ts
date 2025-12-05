import { type NextRequest, NextResponse } from "next/server"

const GEMINI_API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY
const GEMINI_ENDPOINT = "https://generativelanguage.googleapis.com/v1/models/gemini-2.0-flash-lite:generateContent"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { message, userId, moodContext } = body

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      )
    }

    if (!GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "AI service not configured" },
        { status: 500 }
      )
    }

    // Build context for personalized wellness coaching
    const systemPrompt = `You are MindWell, a compassionate and knowledgeable mental health and wellness coach. 
    Your role is to:
    1. Listen empathetically to the user's concerns
    2. Provide evidence-based wellness advice and coping strategies
    3. Ask thoughtful follow-up questions to understand their situation better
    4. Suggest practical exercises like breathing techniques, mindfulness, or journaling
    5. Encourage professional help when needed
    6. Remember previous context in the conversation for continuity
    
    Current mood context: ${moodContext || "User has not shared mood data yet"}
    
    Keep responses warm, supportive, and focused on actionable wellness strategies.
    If the user mentions crisis or self-harm, immediately suggest professional resources.`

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
                text: `System Instruction: ${systemPrompt}\n\nUser message: ${message}`,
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
        { error: "Failed to generate wellness response" },
        { status: 500 }
      )
    }

    const data = await response.json()
    const aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text

    if (!aiResponse) {
      return NextResponse.json(
        { error: "No response generated" },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      response: aiResponse,
      timestamp: new Date().toISOString(),
    })
  } catch (error: any) {
    console.error("Wellness coach error:", error)
    return NextResponse.json(
      { error: error.message || "Wellness coaching failed" },
      { status: 500 }
    )
  }
}
