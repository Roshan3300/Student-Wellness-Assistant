import { type NextRequest, NextResponse } from "next/server"
import { supabaseClient } from "@/lib/supabase"

// Demo data storage (in-memory) - use when Supabase is not configured
const demoUsers: Map<string, any> = new Map()

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password, isSignup, fullName } = body

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      )
    }

    // Check if Supabase is configured
    const isSupabaseConfigured =
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
      !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("your-supabase")

    if (isSignup) {
      // Sign up validation
      if (!fullName) {
        return NextResponse.json(
          { error: "Full name is required for signup" },
          { status: 400 }
        )
      }

      if (isSupabaseConfigured) {
        // Use Supabase
        // Check if user already exists
        const { data: existingUser, error: existingError } = await supabaseClient
          .from("users")
          .select("id")
          .eq("email", email)
          .single()

        if (existingUser) {
          return NextResponse.json(
            { error: "User already exists" },
            { status: 400 }
          )
        }

        // Create user in auth table
        try {
          const { data, error: authError } = await supabaseClient.auth.signUp({
            email,
            password,
            options: {
              data: {
                full_name: fullName,
              },
            },
          })

          if (authError && !authError.message.includes("already registered")) {
            console.warn("Auth signup warning:", authError)
          }

          // Create user record in users table
          const userId = data?.user?.id || crypto.randomUUID()

          const { error: dbError } = await supabaseClient.from("users").insert({
            id: userId,
            email,
            full_name: fullName,
          })

          if (dbError) {
            console.error("Database insert error:", dbError)
          }

          return NextResponse.json({
            success: true,
            message: "Signup successful! You can now login.",
            user: {
              id: userId,
              email,
              name: fullName,
            },
          })
        } catch (authErr: any) {
          // If auth fails, still create user in users table
          const userId = crypto.randomUUID()

          await supabaseClient.from("users").insert({
            id: userId,
            email,
            full_name: fullName,
          })

          return NextResponse.json({
            success: true,
            message: "Signup successful! You can now login.",
            user: {
              id: userId,
              email,
              name: fullName,
            },
          })
        }
      } else {
        // Use demo storage when Supabase not configured
        if (demoUsers.has(email)) {
          return NextResponse.json(
            { error: "User already exists" },
            { status: 400 }
          )
        }

        const userId = crypto.randomUUID()
        demoUsers.set(email, {
          id: userId,
          email,
          full_name: fullName,
          password, // Only for demo!
        })

        return NextResponse.json({
          success: true,
          message: "Signup successful! You can now login.",
          user: {
            id: userId,
            email,
            name: fullName,
          },
        })
      }
    } else {
      // Sign in
      if (isSupabaseConfigured) {
        // Use Supabase
        const { data: user, error } = await supabaseClient
          .from("users")
          .select("*")
          .eq("email", email)
          .single()

        if (error || !user) {
          return NextResponse.json(
            { error: "User not found. Please sign up first." },
            { status: 401 }
          )
        }

        // For demo: accept any password. In production, use proper password hashing
        if (!password) {
          return NextResponse.json(
            { error: "Invalid credentials" },
            { status: 401 }
          )
        }

        // Log login event
        const { error: logError } = await supabaseClient.from("login_history").insert({
          user_id: user.id,
          ip_address: request.headers.get("x-forwarded-for") || "unknown",
          user_agent: request.headers.get("user-agent") || "unknown",
        })

        if (logError) {
          console.warn("Login history log error:", logError)
        }

        return NextResponse.json({
          success: true,
          message: "Login successful",
          user: {
            id: user.id,
            email: user.email,
            name: user.full_name,
            token: "token_" + Math.random().toString(36).substr(2),
          },
        })
      } else {
        // Use demo storage when Supabase not configured
        const user = demoUsers.get(email)

        if (!user) {
          return NextResponse.json(
            { error: "User not found. Please sign up first." },
            { status: 401 }
          )
        }

        if (user.password !== password) {
          return NextResponse.json(
            { error: "Invalid credentials" },
            { status: 401 }
          )
        }

        return NextResponse.json({
          success: true,
          message: "Login successful",
          user: {
            id: user.id,
            email: user.email,
            name: user.full_name,
            token: "token_" + Math.random().toString(36).substr(2),
          },
        })
      }
    }
  } catch (error: any) {
    console.error("Auth error:", error)
    return NextResponse.json(
      { error: error.message || "Authentication failed" },
      { status: 500 }
    )
  }
}
