export interface Question {
  id: number;
  question: string;
  options: string[];
  correctOption: number;
  points: number;
}

export interface QuizState {
  questions: Question[];
  currentQuestionIndex: number;
  score: number;
  answeredQuestions: Set<number>;
  skippedQuestions: Set<number>;
  isStarted: boolean;
  isFinished: boolean;
  loading: boolean;
}

export interface QuizResult {
  score: number;
  totalPossible: number;
  percentage: number;
  answeredCount: number;
  skippedCount: number;
  unansweredCount: number;
}
