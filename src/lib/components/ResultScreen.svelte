<script lang="ts">
  import { createEventDispatcher } from "svelte";
  import { onMount } from "svelte";
  import { tweened } from "svelte/motion";
  import { cubicOut } from "svelte/easing";
  import type { QuizResult } from "$lib/types/quiz";
  import {
    SCORE_THRESHOLDS,
    SCORE_MESSAGES,
    SCORE_EMOJIS,
  } from "$lib/constants/quiz";

  export let quizResult: QuizResult;

  const dispatch = createEventDispatcher();

  let displayScore = tweened(0, {
    duration: 2000,
    easing: cubicOut,
  });

  let displayPercentage = tweened(0, {
    duration: 2000,
    easing: cubicOut,
  });

  onMount(() => {
    setTimeout(() => {
      displayScore.set(quizResult.score);
      displayPercentage.set(quizResult.percentage);
    }, 500);
  });

  function getScoreColor() {
    if (quizResult.percentage >= SCORE_THRESHOLDS.EXCELLENT)
      return "text-green-600";
    if (quizResult.percentage >= SCORE_THRESHOLDS.GOOD)
      return "text-yellow-600";
    return "text-red-600";
  }

  function getScoreEmoji() {
    if (quizResult.percentage >= SCORE_THRESHOLDS.EXCELLENT)
      return SCORE_EMOJIS.EXCELLENT;
    if (quizResult.percentage >= SCORE_THRESHOLDS.GOOD)
      return SCORE_EMOJIS.GOOD;
    if (quizResult.percentage >= SCORE_THRESHOLDS.AVERAGE)
      return SCORE_EMOJIS.AVERAGE;
    return SCORE_EMOJIS.POOR;
  }

  function getScoreMessage() {
    if (quizResult.percentage >= SCORE_THRESHOLDS.EXCELLENT)
      return SCORE_MESSAGES.EXCELLENT;
    if (quizResult.percentage >= SCORE_THRESHOLDS.GOOD)
      return SCORE_MESSAGES.GOOD;
    if (quizResult.percentage >= SCORE_THRESHOLDS.AVERAGE)
      return SCORE_MESSAGES.AVERAGE;
    return SCORE_MESSAGES.POOR;
  }

  function handleRestart() {
    dispatch("restart");
  }
</script>

<div class="h-full w-full flex items-center justify-center p-8">
  <div class="text-center max-w-3xl mx-auto animate-fade-in">
    <!-- Header -->
    <div class="mb-8 animate-bounce-in">
      <div class="text-8xl mb-4">{getScoreEmoji()}</div>
      <h1
        class="text-5xl font-bold text-gray-800 mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"
      >
        Quiz Complete!
      </h1>
      <p class="text-xl text-gray-600">{getScoreMessage()}</p>
    </div>

    <!-- Score Display -->
    <div
      class="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/30 mb-8 animate-slide-up"
    >
      <div class="text-6xl font-bold {getScoreColor()} mb-4">
        {Math.round($displayScore)} / {quizResult.totalPossible}
      </div>
      <div class="text-2xl text-gray-600 mb-6">
        {Math.round($displayPercentage)}%
      </div>

      <!-- Score Bar -->
      <div class="w-full bg-gray-200 rounded-full h-4 mb-6 overflow-hidden">
        <div
          class="h-full rounded-full transition-all duration-2000 ease-out {getScoreColor().replace(
            'text-',
            'bg-'
          )}"
          style="width: {$displayPercentage}%"
        />
      </div>
    </div>

    <!-- Statistics -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 animate-slide-up">
      <div
        class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20"
      >
        <div class="text-4xl mb-2">✅</div>
        <div class="text-2xl font-bold text-green-600">
          {quizResult.answeredCount}
        </div>
        <div class="text-gray-600">Answered</div>
      </div>

      <div
        class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20"
      >
        <div class="text-4xl mb-2">⏭️</div>
        <div class="text-2xl font-bold text-yellow-600">
          {quizResult.skippedCount}
        </div>
        <div class="text-gray-600">Skipped</div>
      </div>

      <div
        class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20"
      >
        <div class="text-4xl mb-2">❓</div>
        <div class="text-2xl font-bold text-gray-600">
          {quizResult.unansweredCount}
        </div>
        <div class="text-gray-600">Unanswered</div>
      </div>
    </div>

    <!-- Action Buttons -->
    <div class="space-y-4 animate-slide-up">
      <button
        on:click={handleRestart}
        class="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-2xl text-xl shadow-lg transform hover:scale-105 transition-all duration-200"
      >
        🔄 Take Quiz Again
      </button>
    </div>
  </div>
</div>
