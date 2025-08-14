import { writable, derived } from "svelte/store";
import type { Question, QuizState, QuizResult } from "$lib/types/quiz";

function createQuizStore() {
  const initialState: QuizState = {
    questions: [],
    currentQuestionIndex: 0,
    score: 0,
    answeredQuestions: new Set(),
    skippedQuestions: new Set(),
    isStarted: false,
    isFinished: false,
    loading: true,
  };

  const { subscribe, set, update } = writable<QuizState>(initialState);

  return {
    subscribe,
    set,
    reset: () => set(initialState),
    startQuiz: () =>
      update((state) => ({
        ...state,
        isStarted: true,
        currentQuestionIndex: 0,
        score: 0,
        answeredQuestions: new Set(),
        skippedQuestions: new Set(),
        isFinished: false,
      })),
    finishQuiz: () =>
      update((state) => ({
        ...state,
        isFinished: true,
      })),
    restartQuiz: () =>
      update((state) => ({
        ...state,
        isStarted: false,
        isFinished: false,
      })),
    setQuestions: (questions: Question[]) =>
      update((state) => ({
        ...state,
        questions,
        loading: false,
      })),
    setLoading: (loading: boolean) =>
      update((state) => ({
        ...state,
        loading,
      })),
    answerQuestion: (selectedOption: number) =>
      update((state) => {
        const currentQuestion = state.questions[state.currentQuestionIndex];
        if (!currentQuestion) return state;

        const newScore =
          currentQuestion.correctOption === selectedOption
            ? state.score + currentQuestion.points
            : state.score;

        const newAnsweredQuestions = new Set(state.answeredQuestions);
        newAnsweredQuestions.add(currentQuestion.id);

        // Remove from skipped questions if it was previously skipped
        const newSkippedQuestions = new Set(state.skippedQuestions);
        newSkippedQuestions.delete(currentQuestion.id);

        return {
          ...state,
          score: newScore,
          answeredQuestions: newAnsweredQuestions,
          skippedQuestions: newSkippedQuestions,
        };
      }),
    skipQuestion: () =>
      update((state) => {
        const currentQuestion = state.questions[state.currentQuestionIndex];
        if (!currentQuestion) return state;

        const newSkippedQuestions = new Set(state.skippedQuestions);
        newSkippedQuestions.add(currentQuestion.id);

        // Remove from answered questions if it was previously answered
        const newAnsweredQuestions = new Set(state.answeredQuestions);
        newAnsweredQuestions.delete(currentQuestion.id);

        return {
          ...state,
          skippedQuestions: newSkippedQuestions,
          answeredQuestions: newAnsweredQuestions,
        };
      }),
    nextQuestion: () =>
      update((state) => {
        if (state.currentQuestionIndex < state.questions.length - 1) {
          return {
            ...state,
            currentQuestionIndex: state.currentQuestionIndex + 1,
          };
        }
        return {
          ...state,
          isFinished: true,
        };
      }),
    previousQuestion: () =>
      update((state) => {
        if (state.currentQuestionIndex > 0) {
          return {
            ...state,
            currentQuestionIndex: state.currentQuestionIndex - 1,
          };
        }
        return state;
      }),
    goToQuestion: (index: number) =>
      update((state) => {
        if (index >= 0 && index < state.questions.length) {
          return {
            ...state,
            currentQuestionIndex: index,
          };
        }
        return state;
      }),
    retakeSkippedQuestions: () =>
      update((state) => {
        // Reset skipped questions to allow retaking
        return {
          ...state,
          skippedQuestions: new Set(),
          isFinished: false,
        };
      }),
  };
}

export const quizStore = createQuizStore();

// Derived stores for computed values
export const currentQuestion = derived(
  quizStore,
  ($store) => $store.questions[$store.currentQuestionIndex]
);

export const quizResult = derived(quizStore, ($store): QuizResult => {
  const totalPossible = $store.questions.reduce((sum, q) => sum + q.points, 0);
  const answeredCount = $store.answeredQuestions.size;
  const skippedCount = $store.skippedQuestions.size;
  const unansweredCount =
    $store.questions.length - answeredCount - skippedCount;
  const percentage =
    totalPossible > 0 ? ($store.score / totalPossible) * 100 : 0;

  return {
    score: $store.score,
    totalPossible,
    percentage,
    answeredCount,
    skippedCount,
    unansweredCount,
  };
});

export const canGoPrevious = derived(
  quizStore,
  ($store) => $store.currentQuestionIndex > 0
);
export const canGoNext = derived(
  quizStore,
  ($store) => $store.currentQuestionIndex < $store.questions.length - 1
);
export const isAnswered = derived(
  [quizStore, currentQuestion],
  ([$store, $currentQuestion]) =>
    $currentQuestion ? $store.answeredQuestions.has($currentQuestion.id) : false
);
export const isSkipped = derived(
  [quizStore, currentQuestion],
  ([$store, $currentQuestion]) =>
    $currentQuestion ? $store.skippedQuestions.has($currentQuestion.id) : false
);
