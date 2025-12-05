import { type NextRequest, NextResponse } from "next/server"

const GEMINI_API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY || ""
const GEMINI_ENDPOINT = "https://generativelanguage.googleapis.com/v1/models/gemini-2.0-flash-lite:generateContent"

// Crisis keywords and patterns
const CRISIS_KEYWORDS = [
  "suicide",
  "kill myself",
  "want to die",
  "end it all",
  "harm myself",
  "self-harm",
  "overdose",
  "cutting",
  "no point living",
  "give up",
]

const CRISIS_RESOURCES = {
  us: {
    crisis_hotline: "988 (Suicide & Crisis Lifeline)",
    crisis_text: "Text HOME to 741741",
    emergency: "911",
  },
  uk: {
    crisis_hotline: "116 123 (Samaritans)",
    crisis_text: "Text HELLO to 50808",
    emergency: "999 or 112",
  },
  international: {
    findhelp: "https://findahelpline.com",
  },
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { message, userId, userLocation = "us" } = body

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      )
    }

    // Check for crisis keywords
    const lowerMessage = message.toLowerCase()
    const hasCrisisKeywords = CRISIS_KEYWORDS.some((keyword) =>
      lowerMessage.includes(keyword)
    )

    if (hasCrisisKeywords && GEMINI_API_KEY) {
      // Use AI to assess if this is a genuine crisis
      const crisisAssessmentPrompt = `Assess if this message indicates a genuine mental health crisis or self-harm risk.
      
User message: "${message}"

Consider:
1. Is there an explicit threat of self-harm or suicide?
2. Is the language expressing genuine distress or just venting?
3. Does the context suggest immediate danger?

Respond with ONLY "HIGH_RISK", "MODERATE_RISK", or "LOW_RISK"`

      const assessmentResponse = await fetch(GEMINI_ENDPOINT, {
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
                  text: crisisAssessmentPrompt,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 20,
          },
        }),
      })

      if (assessmentResponse.ok) {
        const assessmentData = await assessmentResponse.json()
        const riskLevel =
          assessmentData.candidates?.[0]?.content?.parts?.[0]?.text?.trim()

        if (riskLevel?.includes("HIGH_RISK")) {
          return NextResponse.json({
            success: true,
            crisisDetected: true,
            riskLevel: "HIGH",
            resources: CRISIS_RESOURCES[userLocation as keyof typeof CRISIS_RESOURCES] || CRISIS_RESOURCES.us,
            message:
              "Your safety is our priority. Please reach out to a mental health professional immediately.",
            userId,
            timestamp: new Date().toISOString(),
          })
        } else if (riskLevel?.includes("MODERATE_RISK")) {
          return NextResponse.json({
            success: true,
            crisisDetected: true,
            riskLevel: "MODERATE",
            resources: CRISIS_RESOURCES[userLocation as keyof typeof CRISIS_RESOURCES] || CRISIS_RESOURCES.us,
            message:
              "We're concerned about your wellbeing. Please consider talking to a professional.",
            userId,
            timestamp: new Date().toISOString(),
          })
        }
      }
    }

    // No crisis detected
    return NextResponse.json({
      success: true,
      crisisDetected: false,
      riskLevel: "LOW",
      message: "No crisis detected. Continue with regular support.",
      userId,
      timestamp: new Date().toISOString(),
    })
  } catch (error: any) {
    console.error("Crisis detection error:", error)
    return NextResponse.json(
      { error: error.message || "Crisis detection failed" },
      { status: 500 }
    )
  }
}
