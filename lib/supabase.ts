import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ""
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY || ""

// Client for browser (public)
export const supabaseClient = createClient(supabaseUrl, supabaseAnonKey)

// Server-side client (with service key for admin operations)
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    persistSession: false,
  },
})

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          full_name: string
          avatar_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          email: string
          full_name: string
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      login_history: {
        Row: {
          id: string
          user_id: string
          login_time: string
          logout_time: string | null
          ip_address: string | null
          user_agent: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          login_time: string
          logout_time?: string | null
          ip_address?: string | null
          user_agent?: string | null
          created_at?: string
        }
      }
      chat_history: {
        Row: {
          id: string
          user_id: string
          message: string
          role: "user" | "assistant"
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          message: string
          role: "user" | "assistant"
          created_at?: string
        }
      }
      assessments: {
        Row: {
          id: string
          user_id: string
          score: number
          category: string
          answers: any
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          score: number
          category: string
          answers: any
          created_at?: string
        }
      }
      mood_tracking: {
        Row: {
          id: string
          user_id: string
          mood: number
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          mood: number
          notes?: string | null
          created_at?: string
        }
      }
    }
  }
}
