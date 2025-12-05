import { type NextRequest, NextResponse } from "next/server"

const GEMINI_API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY || ""
const GEMINI_ENDPOINT = "https://generativelanguage.googleapis.com/v1/models/gemini-2.0-flash-lite:generateContent"

// Mindfulness exercises database
const MINDFULNESS_EXERCISES = {
  breathing: {
    name: "Box Breathing",
    duration: "5 minutes",
    description: "Inhale for 4, hold for 4, exhale for 4, hold for 4",
  },
  meditation: {
    name: "Body Scan Meditation",
    duration: "10 minutes",
    description: "Progressive relaxation focusing on different body parts",
  },
  grounding: {
    name: "5-4-3-2-1 Grounding",
    duration: "5 minutes",
    description: "Notice 5 things you see, 4 you feel, 3 you hear, 2 you smell, 1 you taste",
  },
  progressive: {
    name: "Progressive Muscle Relaxation",
    duration: "15 minutes",
    description: "Tense and release different muscle groups",
  },
  visualization: {
    name: "Guided Visualization",
    duration: "10 minutes",
    description: "Imagine a peaceful place with all your senses",
  },
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { stressLevel, preference, timeAvailable, userId } = body

    if (!stressLevel) {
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

    // Select appropriate exercise
    let selectedExercise = MINDFULNESS_EXERCISES.breathing
    const timeNum = parseInt(timeAvailable || "10", 10)

    if (preference === "breathing") {
      selectedExercise = MINDFULNESS_EXERCISES.breathing
    } else if (preference === "meditation" && timeNum >= 10) {
      selectedExercise = MINDFULNESS_EXERCISES.meditation
    } else if (preference === "grounding") {
      selectedExercise = MINDFULNESS_EXERCISES.grounding
    } else if (stressLevel > 7 && timeNum >= 15) {
      selectedExercise = MINDFULNESS_EXERCISES.progressive
    }

    // Generate personalized guided instruction
    const guidedPrompt = `Create a detailed, calming guided instruction for: ${selectedExercise.name}

Stress level: ${stressLevel}/10
Time available: ${timeAvailable} minutes
Description: ${selectedExercise.description}

Please provide:
1. A gentle opening statement
2. Step-by-step instructions (numbered)
3. What the person should focus on
4. A calming closing statement
5. Tips to deepen the experience

Make it feel like a personal guide speaking to them. Use warm, supportive language. Keep it under ${timeAvailable * 15} words.`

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
                text: guidedPrompt,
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
        { error: "Failed to generate mindfulness guide" },
        { status: 500 }
      )
    }

    const data = await response.json()
    const guidedInstruction = data.candidates?.[0]?.content?.parts?.[0]?.text

    if (!guidedInstruction) {
      return NextResponse.json(
        { error: "No guide generated" },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      exercise: {
        name: selectedExercise.name,
        duration: selectedExercise.duration,
        description: selectedExercise.description,
      },
      guidedInstruction,
      stressLevel,
      userId,
      recommendedTime: selectedExercise.duration,
      timestamp: new Date().toISOString(),
    })
  } catch (error: any) {
    console.error("Mindfulness guide error:", error)
    return NextResponse.json(
      { error: error.message || "Mindfulness guide generation failed" },
      { status: 500 }
    )
  }
}
