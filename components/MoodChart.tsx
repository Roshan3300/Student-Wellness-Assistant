"use client"

import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts"

const mockData = [
  { week: "W1", score: 32 },
  { week: "W2", score: 35 },
  { week: "W3", score: 30 },
  { week: "W4", score: 38 },
  { week: "W5", score: 41 },
  { week: "W6", score: 39 },
  { week: "W7", score: 44 },
  { week: "W8", score: 42 },
  { week: "W9", score: 45 },
  { week: "W10", score: 47 },
  { week: "W11", score: 46 },
  { week: "W12", score: 48 },
]

export default function MoodChart() {
  return (
    <div className="card p-6">
      <h2 className="text-lg font-semibold text-slate-900 mb-4">Wellness Trend (Last 12 Weeks)</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={mockData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="week" stroke="#94a3b8" style={{ fontSize: "12px" }} />
          <YAxis domain={[0, 50]} stroke="#94a3b8" style={{ fontSize: "12px" }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#fff",
              border: "1px solid #e2e8f0",
              borderRadius: "8px",
            }}
          />
          <Line
            type="monotone"
            dataKey="score"
            stroke="#0B5FFF"
            strokeWidth={3}
            dot={{ fill: "#0B5FFF", r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
      <p className="text-xs text-slate-600 mt-4">📈 Your wellness score is trending upward. Keep up the great work!</p>
    </div>
  )
}
