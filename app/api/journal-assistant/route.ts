import { type NextRequest, NextResponse } from "next/server"

const GEMINI_API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY || ""
const GEMINI_ENDPOINT = "https://generativelanguage.googleapis.com/v1/models/gemini-2.0-flash-lite:generateContent"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { journalEntry, userId, moodBefore } = body

    if (!journalEntry) {
      return NextResponse.json(
        { error: "Journal entry is required" },
        { status: 400 }
      )
    }

    if (!GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "AI service not configured" },
        { status: 500 }
      )
    }

    // Generate AI response to journal entry
    const journalPrompt = `You are a supportive wellness journal assistant. The user just shared this journal entry:

"${journalEntry}"

Their mood before writing: ${moodBefore || "Not specified"}

Please:
1. Acknowledge and validate their feelings
2. Identify key emotions and themes in their writing
3. Ask a thoughtful follow-up question to help them reflect deeper
4. Suggest one journaling prompt or exercise they could try next
5. Offer encouragement

Keep your response warm, empathetic, and focused on helping them process their emotions and find insights.`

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
                text: journalPrompt,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.8,
          topP: 0.9,
          maxOutputTokens: 400,
        },
      }),
    })

    if (!response.ok) {
      const error = await response.json()
      console.error("Gemini API error:", error)
      return NextResponse.json(
        { error: "Failed to process journal entry" },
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

    // Analyze sentiment
    const sentimentPrompt = `Analyze the sentiment of this journal entry in one word: "${journalEntry}"`
    const sentimentResponse = await fetch(GEMINI_ENDPOINT, {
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
                text: sentimentPrompt,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.5,
          maxOutputTokens: 10,
        },
      }),
    })

    let sentiment = "neutral"
    if (sentimentResponse.ok) {
      const sentimentData = await sentimentResponse.json()
      const detectedSentiment = sentimentData.candidates?.[0]?.content?.parts?.[0]?.text?.trim().toLowerCase()
      if (["positive", "negative", "anxious", "sad", "happy", "hopeful", "worried"].includes(detectedSentiment)) {
        sentiment = detectedSentiment
      }
    }

    return NextResponse.json({
      success: true,
      response: aiResponse,
      sentiment,
      entryLength: journalEntry.length,
      userId,
      timestamp: new Date().toISOString(),
    })
  } catch (error: any) {
    console.error("Journal assistant error:", error)
    return NextResponse.json(
      { error: error.message || "Journal processing failed" },
      { status: 500 }
    )
  }
}
