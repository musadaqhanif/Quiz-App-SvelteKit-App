import type { Question } from "$lib/types/quiz";
import { QUIZ_CONFIG } from "$lib/constants/quiz";

export class QuizService {
  static async fetchQuestions(): Promise<Question[]> {
    try {
      const response = await fetch(`${QUIZ_CONFIG.API_BASE_URL}/questions`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.questions || data;
    } catch (error) {
      console.error("Failed to fetch questions:", error);
      throw new Error("Failed to load quiz questions. Please try again later.");
    }
  }

  static async fetchQuestionsWithFallback(): Promise<Question[]> {
    try {
      return await this.fetchQuestions();
    } catch (error) {
      // Fallback to local data if API fails
      console.warn("API failed, using fallback data:", error);
      return this.getFallbackQuestions();
    }
  }

  private static getFallbackQuestions(): Question[] {
    // Return a subset of questions as fallback
    return [
      {
        id: 1,
        question: "Which is the most popular JavaScript framework?",
        options: ["Angular", "React", "Svelte", "Vue"],
        correctOption: 1,
        points: QUIZ_CONFIG.POINTS.EASY,
      },
      {
        id: 2,
        question: "Which company invented React?",
        options: ["Google", "Apple", "Netflix", "Facebook"],
        correctOption: 3,
        points: QUIZ_CONFIG.POINTS.EASY,
      },
      {
        id: 3,
        question: "What's the fundamental building block of React apps?",
        options: ["Components", "Blocks", "Elements", "Effects"],
        correctOption: 0,
        points: QUIZ_CONFIG.POINTS.EASY,
      },
    ];
  }
}
