import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getCategoryColor(category: string) {
  const colorMap: Record<string, any> = {
    "HIGH CONCERN": {
      color: "text-red-600",
      bgColor: "bg-red-50",
      icon: "AlertCircle",
    },
    "MODERATE CONCERN": {
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
      icon: "AlertTriangle",
    },
    "MILD CONCERN": {
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      icon: "Info",
    },
    GOOD: {
      color: "text-green-600",
      bgColor: "bg-green-50",
      icon: "CheckCircle",
    },
  }

  const config = colorMap[category] || colorMap["MILD CONCERN"]
  return {
    color: config.color,
    bgColor: config.bgColor,
    icon: config.icon,
  }
}

export function getCategoryRecommendations(category: string): string[] {
  const recommendations: Record<string, string[]> = {
    "HIGH CONCERN": [
      "Schedule an urgent appointment with campus counselor",
      "Practice daily 5-10 minute meditation or breathing exercises",
      "Establish a consistent sleep schedule (8 hours per night)",
      "Reach out to trusted friends or family for support",
      "Consider joining a mental health support group",
      "Limit caffeine and engage in 20 minutes of daily exercise",
    ],
    "MODERATE CONCERN": [
      "Book a counseling session within the next week",
      "Implement a daily gratitude practice",
      "Establish boundaries with stressful commitments",
      "Try journaling 10 minutes daily to process emotions",
      "Engage in moderate exercise 3-4 times per week",
      "Practice progressive muscle relaxation for 10 minutes daily",
    ],
    "MILD CONCERN": [
      "Continue regular self-care routines",
      "Maintain consistent sleep and exercise schedules",
      "Practice mindfulness for 5 minutes daily",
      "Stay connected with your support network",
      "Consider quarterly check-ins with a counselor",
      "Pursue activities that bring you joy",
    ],
    GOOD: [
      "Maintain your current wellness habits",
      "Share your strategies with friends who might need support",
      "Continue regular exercise and sleep routines",
      "Practice gratitude and mindfulness regularly",
      "Schedule preventive counseling check-ups",
      "Encourage others to prioritize their mental health",
    ],
  }

  return recommendations[category] || recommendations["MILD CONCERN"]
}

export function calculateScore(answers: number[]): { score: number; category: string } {
  const sum = answers.reduce((a, b) => a + b, 0)

  let category = "GOOD"
  if (sum <= 19) category = "HIGH CONCERN"
  else if (sum <= 29) category = "MODERATE CONCERN"
  else if (sum <= 39) category = "MILD CONCERN"

  return { score: sum, category }
}
