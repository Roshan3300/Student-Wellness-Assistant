import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "MindWell - Student Wellness Assistant",
  description: "AI-powered mental health and wellness tracking for students",
  generator: "Next.js",
}

export const viewport: Viewport = {
  themeColor: "#0B5FFF",
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased bg-slate-50`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
