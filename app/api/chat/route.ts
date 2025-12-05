import { type NextRequest, NextResponse } from "next/server"
import { supabaseClient } from "@/lib/supabase"

const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { messages, userId } = body

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Invalid messages format" }, { status: 400 })
    }

    if (!API_KEY) {
      return NextResponse.json({ error: "API key not configured" }, { status: 500 })
    }

    const userMessage = messages[messages.length - 1]

    if (userMessage.role !== "user") {
      return NextResponse.json({ error: "Last message must be from user" }, { status: 400 })
    }

    // Save user message to database if userId provided
    if (userId) {
      await supabaseClient.from("chat_history").insert({
        user_id: userId,
        message: userMessage.content,
        role: "user",
      })
    }

    // Build conversation history for context
    const conversationHistory = messages
      .slice(0, -1)
      .map((msg: any) => `${msg.role === "user" ? "User" : "Assistant"}: ${msg.content}`)
      .join("\n")

    const systemPrompt = `You are MindWell AI, a compassionate wellness assistant for students. 
You listen, validate emotions, provide coping strategies, and suggest professional help when needed.
Be warm, supportive, concise (2-4 sentences), and remember conversation context.
If self-harm/suicide is mentioned, suggest: 988 (US), Text HOME to 741741, or https://www.iasp.info/resources/Crisis_Centres/`

    const fullPrompt = `${systemPrompt}

Previous conversation:
${conversationHistory || "This is the start of the conversation"}

Student: ${userMessage.content}`

    // Call Gemini API using REST endpoint (v1 with supported model for free tier)
    const apiResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1/models/gemini-2.0-flash-lite:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: fullPrompt,
                },
              ],
            },
          ],
          generationConfig: {
            maxOutputTokens: 500,
            temperature: 0.7,
          },
        }),
      }
    )

    if (!apiResponse.ok) {
      const errorData = await apiResponse.json()
      throw new Error(errorData.error?.message || "Failed to get response from Gemini API")
    }

    const data = await apiResponse.json()

    const aiMessage =
      data.candidates?.[0]?.content?.parts?.[0]?.text || "I'm here to support you. Could you tell me more?"

    // Save AI response to database if userId provided
    if (userId) {
      await supabaseClient.from("chat_history").insert({
        user_id: userId,
        message: aiMessage,
        role: "assistant",
      })
    }

    return NextResponse.json({
      success: true,
      message: {
        role: "assistant",
        content: aiMessage,
        timestamp: new Date().toISOString(),
      },
    })
  } catch (error: any) {
    console.error("Chat API error:", error)
    return NextResponse.json(
      { error: error.message || "Failed to process message" },
      { status: 500 }
    )
  }
}
