<script lang="ts">
  import { onMount } from "svelte";
  import { tweened } from "svelte/motion";
  import { cubicOut } from "svelte/easing";
  import { SCORE_THRESHOLDS, SCORE_EMOJIS } from "$lib/constants/quiz";

  export let score: number;
  export let totalPossible: number;

  let displayScore = tweened(0, {
    duration: 1000,
    easing: cubicOut,
  });

  let displayPercentage = tweened(0, {
    duration: 1000,
    easing: cubicOut,
  });

  onMount(() => {
    displayScore.set(score);
    displayPercentage.set((score / totalPossible) * 100);
  });

  $: {
    displayScore.set(score);
    displayPercentage.set((score / totalPossible) * 100);
  }

  function getScoreColor() {
    const percentage = (score / totalPossible) * 100;
    if (percentage >= SCORE_THRESHOLDS.EXCELLENT) return "text-green-600";
    if (percentage >= SCORE_THRESHOLDS.GOOD) return "text-yellow-600";
    return "text-red-600";
  }

  function getScoreEmoji() {
    const percentage = (score / totalPossible) * 100;
    if (percentage >= SCORE_THRESHOLDS.EXCELLENT) return SCORE_EMOJIS.EXCELLENT;
    if (percentage >= SCORE_THRESHOLDS.GOOD) return SCORE_EMOJIS.GOOD;
    if (percentage >= SCORE_THRESHOLDS.AVERAGE) return SCORE_EMOJIS.AVERAGE;
    return SCORE_EMOJIS.POOR;
  }
</script>

<div class="space-y-3">
  <!-- Score Display -->
  <div class="text-center space-y-2">
    <div class="text-3xl">{getScoreEmoji()}</div>
    <div class="text-2xl font-bold {getScoreColor()} font-serif">
      {Math.round($displayScore)} / {totalPossible}
    </div>
    <div class="text-sm text-gray-600 font-mono">
      {Math.round($displayPercentage)}% Complete
    </div>
  </div>

  <!-- Score Bar -->
  <div class="space-y-1">
    <div class="flex justify-between text-xs text-gray-600 font-mono">
      <span>Score</span>
      <span>{Math.round($displayPercentage)}%</span>
    </div>
    <div class="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
      <div
        class="h-full rounded-full transition-all duration-1000 ease-out {getScoreColor().replace(
          "text-",
          "bg-"
        )}"
        style="width: {$displayPercentage}%"
      />
    </div>
  </div>

  <!-- Performance Indicator -->
  <div class="text-center">
    {#if $displayPercentage >= SCORE_THRESHOLDS.EXCELLENT}
      <div class="inline-flex items-center px-2 py-1 rounded-full bg-green-100 text-green-800 text-xs font-medium font-sans">
        <span class="mr-1">🏆</span>
        Excellent
      </div>
    {:else if $displayPercentage >= SCORE_THRESHOLDS.GOOD}
      <div class="inline-flex items-center px-2 py-1 rounded-full bg-yellow-100 text-yellow-800 text-xs font-medium font-sans">
        <span class="mr-1">👍</span>
        Good
      </div>
    {:else if $displayPercentage >= SCORE_THRESHOLDS.AVERAGE}
      <div class="inline-flex items-center px-2 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-medium font-sans">
        <span class="mr-1">😐</span>
        Average
      </div>
    {:else}
      <div class="inline-flex items-center px-2 py-1 rounded-full bg-red-100 text-red-800 text-xs font-medium font-sans">
        <span class="mr-1">💪</span>
        Keep Going
      </div>
    {/if}
  </div>
</div>
