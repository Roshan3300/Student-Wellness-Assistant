import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const assessmentId = request.nextUrl.searchParams.get("assessmentId")

  if (!assessmentId) {
    return NextResponse.json({ error: "Assessment ID required" }, { status: 400 })
  }

  // Mock assessment result
  const result = {
    assessmentId,
    score: 42,
    category: "MILD CONCERN",
    summary: "Your wellness assessment indicates some areas for improvement.",
    recommendations: [
      "Establish a consistent sleep routine",
      "Practice daily stress management techniques",
      "Schedule regular social activities",
    ],
    resources: [
      { title: "Sleep Hygiene Guide", url: "#" },
      { title: "Stress Management Tips", url: "#" },
      { title: "Campus Counselor Contact", url: "#" },
    ],
  }

  return NextResponse.json({
    success: true,
    result,
  })
}
