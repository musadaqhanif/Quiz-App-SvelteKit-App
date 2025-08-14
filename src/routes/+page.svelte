<script lang="ts">
  import { onMount } from "svelte";
  import QuestionCard from "$lib/components/QuestionCard.svelte";
  import ProgressBar from "$lib/components/ProgressBar.svelte";
  import ScoreDisplay from "$lib/components/ScoreDisplay.svelte";
  import WelcomeScreen from "$lib/components/WelcomeScreen.svelte";
  import ResultScreen from "$lib/components/ResultScreen.svelte";
  import LoadingSpinner from "$lib/components/LoadingSpinner.svelte";
  import {
    quizStore,
    currentQuestion,
    quizResult,
    canGoPrevious,
    canGoNext,
    isAnswered,
    isSkipped,
  } from "$lib/stores/quizStore";
  import { QuizService } from "$lib/services/quizService";

  let direction: "left" | "right" = "right";
  let sidebarOpen = false;

  onMount(async () => {
    try {
      const questions = await QuizService.fetchQuestionsWithFallback();
      quizStore.setQuestions(questions);
    } catch (error) {
      console.error("Failed to fetch questions:", error);
      quizStore.setLoading(false);
    }
  });

  function startQuiz() {
    quizStore.startQuiz();
  }

  function answerQuestion(selectedOption: number) {
    quizStore.answerQuestion(selectedOption);
    nextQuestion();
  }

  function skipQuestion() {
    quizStore.skipQuestion();
    nextQuestion();
  }

  function nextQuestion() {
    direction = "right";
    quizStore.nextQuestion();
  }

  function previousQuestion() {
    direction = "left";
    quizStore.previousQuestion();
  }

  function restartQuiz() {
    quizStore.restartQuiz();
  }

  function goToQuestion(index: number) {
    const currentIndex = $quizStore.currentQuestionIndex;
    direction = index > currentIndex ? "right" : "left";
    quizStore.goToQuestion(index);
  }

  function retakeSkippedQuestions() {
    quizStore.retakeSkippedQuestions();
  }

  function toggleSidebar() {
    sidebarOpen = !sidebarOpen;
  }
</script>

<div
  class="h-screen w-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex flex-col overflow-hidden"
>
  {#if $quizStore.loading}
    <div class="flex-1 flex items-center justify-center">
      <LoadingSpinner size="lg" color="primary" />
    </div>
  {:else if !$quizStore.isStarted}
    <WelcomeScreen on:start={startQuiz} />
  {:else if $quizStore.isFinished}
    <ResultScreen quizResult={$quizResult} on:restart={restartQuiz} />
  {:else}
    <!-- Main Quiz Layout -->
    <div class="flex-1 flex min-h-0 relative">
      <!-- Mobile Sidebar Toggle Button -->
      <button
        on:click={toggleSidebar}
        class="lg:hidden fixed top-4 left-4 z-50 bg-indigo-600 text-white p-2 rounded-lg shadow-lg hover:bg-indigo-700 transition-colors duration-200"
        title="Toggle Progress Panel"
      >
        {#if sidebarOpen}
          <span class="text-lg">✕</span>
        {:else}
          <span class="text-lg">☰</span>
        {/if}
      </button>

      <!-- Collapsible Sidebar - Progress and Score -->
      <div
        class="fixed lg:relative inset-0 lg:inset-auto z-40 lg:z-auto transition-transform duration-300 ease-in-out {sidebarOpen
          ? 'translate-x-0'
          : '-translate-x-full lg:translate-x-0'} lg:translate-x-0"
      >
        <div
          class="w-80 lg:w-72 h-full bg-white/95 backdrop-blur-sm border-r border-white/30 p-4 space-y-4 overflow-y-auto shadow-xl lg:shadow-none"
        >
          <!-- Progress Section -->
          <div class="space-y-3">
            <h3 class="text-lg font-bold text-gray-800 text-center font-serif">
              Quiz Progress
            </h3>
            <ProgressBar
              current={$quizStore.currentQuestionIndex + 1}
              total={$quizStore.questions.length}
              attempted={$quizResult.answeredCount + $quizResult.skippedCount}
              quizState={$quizStore}
              on:goToQuestion={({ detail }) => goToQuestion(detail)}
            />
          </div>

          <!-- Score Section -->
          <div class="space-y-3">
            <h3 class="text-lg font-bold text-gray-800 text-center font-serif">
              Your Score
            </h3>
            <ScoreDisplay
              score={$quizStore.score}
              totalPossible={$quizResult.totalPossible}
            />
          </div>

          <!-- Quick Stats -->
          <div class="bg-indigo-50 rounded-lg p-3 space-y-2">
            <h4
              class="text-xs font-semibold text-indigo-800 text-center font-mono"
            >
              Quick Stats
            </h4>
            <div class="grid grid-cols-2 gap-2 text-center">
              <div class="bg-white rounded-lg p-2">
                <div class="text-sm font-bold text-green-600 font-mono">
                  {$quizResult.answeredCount}
                </div>
                <div class="text-xs text-gray-600">Answered</div>
              </div>
              <div class="bg-white rounded-lg p-2">
                <div class="text-sm font-bold text-yellow-600 font-mono">
                  {$quizResult.skippedCount}
                </div>
                <div class="text-xs text-gray-600">Skipped</div>
              </div>
            </div>
          </div>

          <!-- Retake Skipped Questions Button -->
          {#if $quizResult.skippedCount > 0}
            <div class="space-y-2">
              <button
                on:click={retakeSkippedQuestions}
                class="w-full px-3 py-2 bg-orange-100 hover:bg-orange-200 text-orange-800 font-medium rounded-lg transition-colors duration-200 text-sm font-sans"
              >
                🔄 Retake Skipped ({$quizResult.skippedCount})
              </button>
            </div>
          {/if}
        </div>
      </div>

      <!-- Question Card Area -->
      <div class="flex-1 flex items-center justify-center p-4 lg:p-6 min-h-0">
        {#if $currentQuestion}
          <div class="w-full max-w-lg lg:max-w-xl">
            <QuestionCard
              question={$currentQuestion}
              {direction}
              on:answer={({ detail }) => answerQuestion(detail)}
              on:skip={skipQuestion}
              on:previous={previousQuestion}
              on:next={nextQuestion}
              canGoPrevious={$canGoPrevious}
              canGoNext={$canGoNext}
              isAnswered={$isAnswered}
              isSkipped={$isSkipped}
            />
          </div>
        {/if}
      </div>

      <!-- Mobile Overlay -->
      {#if sidebarOpen}
        <div
          class="lg:hidden fixed inset-0 bg-black/20 z-30"
          on:click={toggleSidebar}
        />
      {/if}
    </div>
  {/if}
</div>
