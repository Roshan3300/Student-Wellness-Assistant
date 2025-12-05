import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const userId = request.nextUrl.searchParams.get("userId")

  if (!userId) {
    return NextResponse.json({ error: "User ID required" }, { status: 400 })
  }

  // Mock user data
  const user = {
    id: userId,
    name: "Raj Kumar",
    email: "raj@example.com",
    role: "student",
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    assessmentCount: 3,
    lastAssessment: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  }

  return NextResponse.json({ success: true, user })
}
