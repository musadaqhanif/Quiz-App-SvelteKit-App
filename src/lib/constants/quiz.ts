export const QUIZ_CONFIG = {
  API_BASE_URL: "http://localhost:9000",
  ANIMATION_DELAY: 1000,
  SCORE_THRESHOLDS: {
    EXCELLENT: 80,
    GOOD: 60,
    AVERAGE: 40,
  },
  POINTS: {
    EASY: 10,
    MEDIUM: 20,
    HARD: 30,
  },
} as const;

export const SCORE_THRESHOLDS = {
  EXCELLENT: 80,
  GOOD: 60,
  AVERAGE: 40,
} as const;

export const SCORE_MESSAGES = {
  EXCELLENT: "Excellent! You really know your React!",
  GOOD: "Good job! You have solid React knowledge.",
  AVERAGE: "Not bad! Keep learning and practicing.",
  POOR: "Keep studying! React takes time to master.",
} as const;

export const SCORE_EMOJIS = {
  EXCELLENT: "🏆",
  GOOD: "👍",
  AVERAGE: "😐",
  POOR: "💪",
} as const;
